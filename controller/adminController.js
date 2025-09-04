const adminModel = require('../model/adminModel')
const bcrypt = require('bcrypt')
const userModel = require('../model/userModel')
const userSchema = require('../model/userModel');
const saltround = 10;


const loadLogin = async (req ,res) => {

    res.render('admin/login')
}


const login = async (req ,res) => {

    try {
        
        const {username,password} = req.body

        // console.log(username,password)

        const admin = await adminModel.findOne({username})

        if (!admin) return res.render('admin/login', {message: 'Invalid Match'})

        const isMatch = await bcrypt.compare(password, admin.password)

        if(!isMatch) return res.render('admin/login',{message: 'Invalid Match'})

        req.session.admin = true
        
        res.redirect('/admin/dashboard')

    } catch (error) {
        res.send(error)
    }
}


const loadDashboard = async (req, res) => {

    try {

        const admin = req.session.admin;
        if (!admin) return res.render('admin/login'); 

        const users = await userModel.find({});
        res.render('admin/dashboard', { users });

    } catch (error) {

        console.error(error);
        res.render('admin/dashboard', { message: 'Error loading dashboard' });
    }
}


const editUser = async (req, res) => {

    try {
        
        const {username,email,id} = req.body

        const user = await userModel.findOneAndUpdate(
            {_id:id},
            {$set:{username,email}},
            // { new:true }
        )
    
        
       res.redirect('/admin/dashboard')


    } catch (error) {
        console.log(error);
        res.status(500).send('Something went wrong while updating the user.');
    }
}


const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await userSchema.findOne({ email });
        if (user) return res.render('admin/register', { message: 'User already exists' });

        // const saltround = 10; 
        const hashedPassword = await bcrypt.hash(password, saltround);

        const newUser = new userSchema({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect('/admin/dashboard');  
    } catch (error) {
        res.render('admin/register', { message: 'Something went wrong' });
    }
}


const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;  
        const user = await userModel.findByIdAndDelete(userId);

        if (!user) {
            return render('admin/dashboard', { message: 'User not found' });
        }

        res.redirect('/admin/dashboard');
    } catch (error) {
        console.error(error);
        res.render('admin/dashboard', { message: 'Error deleting user' });
    }
}


const logout = (req,res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err)
        }
        res.redirect('/admin/login');
    });
}


module.exports = {
    loadLogin,
    login, 
    loadDashboard,
    editUser,
    registerUser,
    logout,
    deleteUser

    }
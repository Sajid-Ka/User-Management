const userSchema = require('../model/userModel');
const bcrypt = require('bcrypt');
const saltround = 10;

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        
        const user = await userSchema.findOne({ email });
        if (user) return res.render('user/register', { message: 'User already exists' });

        
        if (password.length < 8) {
            return res.render('user/register', {
                message: 'Password must be at least 8 characters long.',
            });
        }
        
        const hashedPassword = await bcrypt.hash(password, saltround);

        
        const newUser = new userSchema({
            username,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        res.render('user/login', { message: 'User created successfully' });
    } catch (error) {
        res.render('user/register', { message: 'Something went wrong' });
    }
};

const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);
        }
        res.redirect('/user/login');
    });
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await userSchema.findOne({ username });
        if (!user) return res.render('user/login', { message: 'User does not exist' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.render('user/login', { message: 'Incorrect password' });

        req.session.user = true;

        res.render('user/userHome', { message: 'Login Successful' });
    } catch (error) {
        res.render('user/login', { message: 'Something went wrong' });
    }
};

const loadRegister = (req, res) => {
    res.render('user/register');
};

const loadLogin = (req, res) => {
    res.render('user/login');
};

const loadHome = (req, res) => {
    res.render('user/userHome');
};

module.exports = {
    registerUser,
    loadRegister,
    loadLogin,
    login,
    loadHome,
    logout,
};

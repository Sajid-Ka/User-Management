const express = require('express')
const router = express.Router()
const adminController = require('../controller/adminController')
const adminAuth = require('../middleware/adminAuth')



router.get('/login',adminAuth.islogin,adminController.loadLogin)
router.post('/login',adminController.login)
router.get('/dashboard',adminAuth.checkSession,adminController.loadDashboard )
router.post('/edit-user',adminAuth.checkSession,adminController.editUser)

router.get('/register',(req ,res)=>{
    res.render('admin/register')
})

router.post('/register',adminController.registerUser)
router.get('/logout',adminAuth.checkSession, adminController.logout)
router.post('/delete/:id',adminAuth.checkSession,adminController.deleteUser)


module.exports = router
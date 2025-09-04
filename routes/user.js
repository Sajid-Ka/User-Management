const express = require('express')
const router = express.Router();
const userController = require('../controller/userController')
const auth = require('../middleware/auth')
const adminController = require('../controller/adminController')


router.get('/login',auth.islogin, userController.loadLogin)
router.post('/login',userController.login)
router.get('/register',auth.islogin, userController.loadRegister)
router.post('/register',userController.registerUser)
router.get('/home',auth.checkSession, userController.loadHome)
router.get('/logout',auth.checkSession, userController.logout)


module.exports = router
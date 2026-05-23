const express = require('express')
const router = express.Router()
const userController = require('../Controller/UserController')
const adminController = require('../Controller/AuthController')


//ADMIN
router.post('/admin', adminController.admin);

//USER
router.post('/user', userController.userCtrl);
router.get('/getUser', userController.getUser);
router.get('/getbyname/:name', userController.getByName);

module.exports = router;
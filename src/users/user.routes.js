const express = require('express')

const auth = require('../middlewares/auth')
const UserService = require('./user.service')
const UserController = require('./user.controller')

const router = express.Router();

const userService = new UserService();
const userController = new UserController(userService);

// Registration route
router.post('/register', userController.register);

// Login route
router.post('/login', userController.login);

router.get('/me', auth, userController.profile);
// my profile route
// router.get('/me', auth, userController.profile);



module.exports = router;


const express = require('express');
const router = express.Router();
const db = require('../db.config');
const userControllers = require('../controllers/userControllers');
const authenticateToken = require('../middleware/auth.js');
const bcrypt = require('bcryptjs');

// -------for user --------
router.post('/create-account', userControllers.createUser);
router.post('/login' , userControllers.userLogin);
router.post('/modify-user', authenticateToken, userControllers.modifyUser);
router.get('/get-user/:id',  userControllers.getUserById);
router.post('/findall-user' , userControllers.findAllUsers);
router.post('/delete-user/:email' , userControllers.deleteUser);
router.post('/forgot-password', userControllers.forgetUserPassword);
router.post('/change-password', authenticateToken, userControllers.changeUserPassword);


module.exports = router;
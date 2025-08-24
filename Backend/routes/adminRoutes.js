const express = require('express');
const router = express.Router();
const db = require('../db.config.js');
const authenticateToken = require('../middleware/auth.js');
const adminControllers = require('../controllers/adminControllers.js');
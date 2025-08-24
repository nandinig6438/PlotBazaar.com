const express = require('express');
const router = express.Router();
const db = require('../db.config.js');
const enquiryControllers = require('../controllers/enquiryControllers.js');
const authenticateToken = require('../middleware/auth.js');

router.post('/create-enquiry', authenticateToken, enquiryControllers.createEnquiry);
router.post('/send-otp-enquiry', enquiryControllers.sendOtp);
router.post('/verify-otp-enquiry', enquiryControllers.verifyOtp);
router.post('/send-enquiry-email', enquiryControllers.sendEnquiryEmail);

module.exports = router;
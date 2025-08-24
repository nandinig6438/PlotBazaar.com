const express = require('express');
const router = express.Router();
const db = require('../db.config');
const postControllers = require('../controllers/postControllers');
const authenticateToken = require('../middleware/auth.js');
const upload = require("../middleware/multer.js");
const multer = require('multer');
const bcrypt = require('bcryptjs');

// -------for post property --------
router.post('/create-property',
    authenticateToken,
     upload.fields([
    { name: "photos", maxCount: 10 },
    { name: "videos", maxCount: 5 },
    { name: "documents", maxCount: 10 },
    ]), 
    postControllers.createProperty
   );
router.get('/get-property/:id' ,  postControllers.getPropertyById );
router.get('/get-property-user', authenticateToken, postControllers.getPropertyPostedBYUser);
router.get('/get-all-listed-properties', postControllers.getAllListedProperties);
router.post('/send-otp', postControllers.sendOtp);
router.post('/verify-otp', postControllers.verifyOtp);
router.post('/get-properties-by-ids', authenticateToken, postControllers.getPropertiesByIds);

module.exports = router;
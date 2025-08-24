const express = require('express');
const router = express.Router();
const db = require('../db.config.js');
const shortlistControllers = require('../controllers/shortlistControllers.js');
const authenticateToken = require('../middleware/auth.js');

router.post('/add-to-shortlist', authenticateToken, shortlistControllers.addToShortlist);
router.delete('/remove-from-shortlist', authenticateToken, shortlistControllers.removeFromShortlist);
router.get('/get-shortlisted-properties', authenticateToken, shortlistControllers.getShortlistedProperties);
router.get('/get-shortlisted-property-ids', authenticateToken, shortlistControllers.getShortlistedPropertyIds);

module.exports = router;
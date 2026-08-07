const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getSummary } = require('../controllers/analyticsController');

// All routes are protected
router.use(auth);

// @route   GET /api/analytics/summary
// @desc    Get analytics summary for current user
// @access  Private
router.get('/summary', getSummary);

module.exports = router;

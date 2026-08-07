const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getStudyLogs,
  addStudyLog,
  deleteStudyLog,
} = require('../controllers/studylogController');

// All routes are protected
router.use(auth);

// @route   GET /api/studylogs
// @desc    Get all study logs for current user
// @access  Private
router.get('/', getStudyLogs);

// @route   POST /api/studylogs
// @desc    Add a new study log
// @access  Private
router.post('/', addStudyLog);

// @route   DELETE /api/studylogs/:id
// @desc    Delete a study log
// @access  Private
router.delete('/:id', deleteStudyLog);

module.exports = router;

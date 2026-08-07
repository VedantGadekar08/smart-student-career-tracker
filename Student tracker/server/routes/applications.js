const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

// All routes are protected
router.use(auth);

// @route   GET /api/applications
// @desc    Get all applications for current user
// @access  Private
router.get('/', getApplications);

// @route   POST /api/applications
// @desc    Add a new application
// @access  Private
router.post('/', addApplication);

// @route   PUT /api/applications/:id
// @desc    Update an application
// @access  Private
router.put('/:id', updateApplication);

// @route   DELETE /api/applications/:id
// @desc    Delete an application
// @access  Private
router.delete('/:id', deleteApplication);

module.exports = router;

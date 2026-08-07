const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

// All routes are protected
router.use(auth);

// @route   GET /api/projects
// @desc    Get all projects for current user
// @access  Private
router.get('/', getProjects);

// @route   POST /api/projects
// @desc    Add a new project
// @access  Private
router.post('/', addProject);

// @route   PUT /api/projects/:id
// @desc    Update a project
// @access  Private
router.put('/:id', updateProject);

// @route   DELETE /api/projects/:id
// @desc    Delete a project
// @access  Private
router.delete('/:id', deleteProject);

module.exports = router;

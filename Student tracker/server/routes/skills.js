const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getSkills,
  addSkill,
  updateSkill,
  deleteSkill,
} = require('../controllers/skillController');

// All routes are protected
router.use(auth);

// @route   GET /api/skills
// @desc    Get all skills for current user
// @access  Private
router.get('/', getSkills);

// @route   POST /api/skills
// @desc    Add a new skill
// @access  Private
router.post('/', addSkill);

// @route   PUT /api/skills/:id
// @desc    Update a skill
// @access  Private
router.put('/:id', updateSkill);

// @route   DELETE /api/skills/:id
// @desc    Delete a skill
// @access  Private
router.delete('/:id', deleteSkill);

module.exports = router;

const express = require('express');
const router = express.Router();
const { createTeam, getTeams, joinTeam } = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createTeam)
  .get(getTeams);

router.post('/:id/join', protect, joinTeam);

module.exports = router;

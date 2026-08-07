const express = require('express');
const router = express.Router();
const { 
  createTournament, 
  getTournaments, 
  getTournamentById, 
  registerTeamForTournament,
  generateBracket
} = require('../controllers/tournamentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('Admin', 'Organizer'), createTournament)
  .get(getTournaments);

router.route('/:id')
  .get(getTournamentById);

router.post('/:id/register', protect, registerTeamForTournament);
router.post('/:id/generate-bracket', protect, authorize('Admin', 'Organizer'), generateBracket);

module.exports = router;

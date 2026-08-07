const express = require('express');
const router = express.Router();
const { updateMatchScore, getTournamentMatches } = require('../controllers/matchController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.put('/:id/update-score', protect, authorize('Admin', 'Organizer'), updateMatchScore);
router.get('/tournament/:tournamentId', getTournamentMatches);

module.exports = router;

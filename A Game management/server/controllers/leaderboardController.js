const Leaderboard = require('../models/Leaderboard');

exports.getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Leaderboard.findOne({ tournamentId: req.params.tournamentId })
      .populate('entries.teamId', 'teamName logo');
      
    if (!leaderboard) {
      return res.status(404).json({ message: 'Leaderboard not found' });
    }
    
    // Sort logic
    leaderboard.entries.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.wins !== a.wins) return b.wins - a.wins;
      return b.scoreDifference - a.scoreDifference;
    });

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

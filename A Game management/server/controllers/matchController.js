const Match = require('../models/Match');

exports.updateMatchScore = async (req, res) => {
  try {
    const { scoreA, scoreB, winnerId, status } = req.body;
    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    match.scoreA = scoreA !== undefined ? scoreA : match.scoreA;
    match.scoreB = scoreB !== undefined ? scoreB : match.scoreB;
    match.winner = winnerId || match.winner;
    match.status = status || match.status;

    await match.save();

    res.json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTournamentMatches = async (req, res) => {
  try {
    const matches = await Match.find({ tournamentId: req.params.tournamentId })
      .populate('teamA', 'teamName logo')
      .populate('teamB', 'teamName logo')
      .populate('winner', 'teamName');
      
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

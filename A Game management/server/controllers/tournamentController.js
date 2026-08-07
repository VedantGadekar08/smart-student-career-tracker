const Tournament = require('../models/Tournament');

exports.createTournament = async (req, res) => {
  try {
    const { title, gameName, startDate, endDate, maxTeams } = req.body;

    const tournament = await Tournament.create({
      title,
      gameName,
      organizerId: req.user._id,
      startDate,
      endDate,
      maxTeams,
      status: 'Upcoming'
    });

    res.status(201).json(tournament);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.find({}).populate('organizerId', 'name');
    res.json(tournaments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTournamentById = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id)
      .populate('organizerId', 'name')
      .populate('teams', 'teamName logo');
      
    if (!tournament) {
      return res.status(404).json({ message: 'Tournament not found' });
    }
    
    res.json(tournament);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.registerTeamForTournament = async (req, res) => {
  try {
    const { teamId } = req.body;
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({ message: 'Tournament not found' });
    }

    if (tournament.teams.includes(teamId)) {
      return res.status(400).json({ message: 'Team already registered' });
    }

    if (tournament.teams.length >= tournament.maxTeams) {
      return res.status(400).json({ message: 'Tournament is full' });
    }

    tournament.teams.push(teamId);
    await tournament.save();

    res.json(tournament);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.generateBracket = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id).populate('teams');
    
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
    if (tournament.teams.length < 2) return res.status(400).json({ message: 'Not enough teams to start' });

    // Mock bracket generation logic (Single Elimination)
    // In a real app, this would create Match records and a Bracket record.
    tournament.status = 'Ongoing';
    await tournament.save();

    res.json({ message: 'Bracket generated and tournament started', tournament });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Team = require('../models/Team');

exports.createTeam = async (req, res) => {
  try {
    const { teamName, logo } = req.body;

    const teamExists = await Team.findOne({ teamName });
    if (teamExists) {
      return res.status(400).json({ message: 'Team name already taken' });
    }

    const team = await Team.create({
      teamName,
      logo,
      captainId: req.user._id,
      players: [req.user._id] // Captain is first player
    });

    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find({}).populate('captainId', 'name').populate('players', 'name');
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.joinTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    
    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    if (team.players.includes(req.user._id)) {
      return res.status(400).json({ message: 'You are already in this team' });
    }

    team.players.push(req.user._id);
    await team.save();

    res.json(team);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

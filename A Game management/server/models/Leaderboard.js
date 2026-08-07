const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema({
  tournamentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament', required: true },
  entries: [
    {
      teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
      points: { type: Number, default: 0 },
      matchesPlayed: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      draws: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      scoreDifference: { type: Number, default: 0 }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Leaderboard', leaderboardSchema);

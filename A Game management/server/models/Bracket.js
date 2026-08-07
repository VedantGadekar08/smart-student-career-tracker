const mongoose = require('mongoose');

const bracketSchema = new mongoose.Schema({
  tournamentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament', required: true },
  rounds: [
    {
      roundNumber: { type: Number, required: true },
      matches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Match' }]
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Bracket', bracketSchema);

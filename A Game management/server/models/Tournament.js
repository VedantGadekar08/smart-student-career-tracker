const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  gameName: { type: String, required: true },
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  maxTeams: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['Upcoming', 'Ongoing', 'Completed'],
    default: 'Upcoming' 
  },
  teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }]
}, { timestamps: true });

module.exports = mongoose.model('Tournament', tournamentSchema);

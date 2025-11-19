const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  totalVisits: {
    type: Number,
    default: 0
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Stats', statsSchema);

const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: { type: String, default: "Monio" },
  hunger: { type: Number, default: 50, min: 0, max: 100 },
  happiness: { type: Number, default: 50, min: 0, max: 100 },
  energy: { type: Number, default: 50, min: 0, max: 100 },
  lastUpdate: { type: Date, default: Date.now }
}, {
  timestamps: true
});

module.exports = mongoose.model("Pet", petSchema);

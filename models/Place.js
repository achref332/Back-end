const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  localisation: { type: String, required: true }, // Ex: "Cap Bon, Tunisie"
  prix_nuit: { type: Number, required: true, min: 0 },
  max_personnes: { type: Number, required: true, min: 1 },
  images: [{ type: String }],
  date_creation: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Place', PlaceSchema);

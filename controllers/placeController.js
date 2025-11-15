const Place = require('../models/Place');

// C - Create
exports.createPlace = async (req, res) => {
  try {
    const newPlace = new Place(req.body);
    const place = await newPlace.save();
    res.status(201).json(place);
  } catch (err) {
    res.status(400).json({ message: "Erreur de création de place.", error: err.message });
  }
};

// R - Read All
exports.getPlaces = async (req, res) => {
  try {
    const places = await Place.find();
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: "Erreur de récupération des places.", error: err.message });
  }
};

// R - Read One (Optionnel mais recommandé pour le CRUD complet)
exports.getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Place non trouvée" });
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
};

// U - Update
exports.updatePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!place) return res.status(404).json({ message: "Place non trouvée" });
    res.json(place);
  } catch (err) {
    res.status(400).json({ message: "Erreur de mise à jour.", error: err.message });
  }
};

// D - Delete
exports.deletePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: "Place non trouvée" });
    res.json({ message: 'Place supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ message: "Erreur de suppression.", error: err.message });
  }
};

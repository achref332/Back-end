const express = require('express');
const router = express.Router();
const placeController = require('../controllers/placeController');

// Routes CRUD pour les places
router.post('/', placeController.createPlace);       // C: Créer
router.get('/', placeController.getPlaces);          // R: Lire tout
router.get('/:id', placeController.getPlaceById);    // R: Lire un seul
router.put('/:id', placeController.updatePlace);     // U: Mettre à jour
router.delete('/:id', placeController.deletePlace);  // D: Supprimer

module.exports = router;
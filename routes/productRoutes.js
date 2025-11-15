const express = require('express');
const router = express.Router();
// Assurez-vous d'avoir ce contrôleur dans server/controllers/productController.js
const { getAllProducts } = require('../controllers/productController'); 

// Définition de la route pour récupérer tous les produits
// Route: GET /api/products
router.get('/', getAllProducts);

module.exports = router;
// EXEMPLE DE CONTROLEUR MINIMAL
const Product = require('../models/Product'); // Assurez-vous que le modèle Product existe aussi

// Récupère et envoie tous les produits
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur lors de la récupération des produits', error });
    }
};
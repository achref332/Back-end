const mongoose = require('mongoose');

// Schéma du produit pour la boutique
const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Le nom du produit est requis"],
        trim: true,
        maxlength: [100, "Le nom ne peut excéder 100 caractères"]
    },
    description: {
        type: String,
        required: [true, "La description du produit est requise"],
        maxlength: [500, "La description ne peut excéder 500 caractères"]
    },
    price: {
        type: Number,
        required: [true, "Le prix du produit est requis"],
        min: [0, "Le prix ne peut pas être négatif"]
    },
    // Stockage de l'image en Base64 pour la démo, comme pour les lieux
    imageUrl: {
        type: String,
        required: false 
    },
    category: {
        type: String,
        default: 'Accessoire de Camping'
    },
    stock: {
        type: Number,
        default: 1
    }
}, {
    timestamps: true // Ajoute createdAt et updatedAt
});

module.exports = mongoose.model('Product', ProductSchema);

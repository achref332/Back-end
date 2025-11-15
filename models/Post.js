const mongoose = require('mongoose');

// --- DÉBUT MODIFICATION (Modèle Post) ---

const PostSchema = new mongoose.Schema({
    // Contenu du message (requis)
    content: {
        type: String,
        required: [true, 'Content is required'],
        trim: true,
        maxlength: [500, 'Post content cannot be more than 500 characters']
    },
    // Auteur du message (ici, un simple champ texte pour simuler un utilisateur)
    author: {
        type: String,
        default: 'Anonyme',
        trim: true
    },
    // Date de création (pour le tri)
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Post = mongoose.model('Post', PostSchema);

module.exports = Post;

// --- FIN MODIFICATION (Modèle Post) ---

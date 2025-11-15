const Post = require('../models/Post');

// --- DÉBUT MODIFICATION (Contrôleur Post) ---

// @desc    Créer un nouveau post
// @route   POST /api/community
// @access  Public (ou Authentifié si l'auth est implémentée)
exports.createPost = async (req, res) => {
    try {
        const { content, author } = req.body;
        
        if (!content) {
            return res.status(400).json({ success: false, error: 'Content is required' });
        }
        
        const post = await Post.create({ 
            content, 
            author: author || 'Anonyme' // Utilise 'Anonyme' si l'auteur n'est pas spécifié
        });

        res.status(201).json({ success: true, data: post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Récupérer tous les posts, triés par date de création (du plus récent au plus ancien)
// @route   GET /api/community
// @access  Public
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: posts.length, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Supprimer un post par ID
// @route   DELETE /api/community/:id
// @access  Public (pour cet exercice, mais devrait être Admin/Authenticated)
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- FIN MODIFICATION (Contrôleur Post) ---

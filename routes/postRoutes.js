const express = require('express');
const { 
    getPosts, 
    createPost, 
    deletePost 
} = require('../controllers/postController');

const router = express.Router();

// --- DÉBUT MODIFICATION (Routes Post) ---

// Route pour récupérer tous les posts et créer un nouveau post
router
    .route('/')
    .get(getPosts)
    .post(createPost);

// Route pour supprimer un post spécifique par ID
router
    .route('/:id')
    .delete(deletePost);

// --- FIN MODIFICATION (Routes Post) ---

module.exports = router;

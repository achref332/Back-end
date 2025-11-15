require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const placeRoutes = require('./routes/placeRoutes');

// Connexion à la base de données
connectDB();

const app = express();

// Middlewares
app.use(cors({
    origin: 'http://localhost:3000' // Permet aux requêtes de votre frontend React
}));
app.use(express.json()); // Permet d'analyser les corps de requête JSON

// Routes principales
app.use('/api/places', placeRoutes); // Endpoint principal pour le CRUD

// Route de test
app.get('/', (req, res) => {
    res.send('API de Tunisia Camping Hub en cours d\'exécution sur le port 5000.');
});

// server/server.js

// 1. Assurez-vous d'utiliser CORS pour autoriser React (sur 3000) à communiquer avec Express (sur 5000)

app.use(cors());

// 2. Assurez-vous que le corps de la requête est parsé
app.use(express.json());

// 3. Assurez-vous que la route est bien montée
const postRoutes = require('./routes/postRoutes');
// ...
app.use('/api/community', postRoutes); 
 // server/server.js ou index.js
// Ceci doit ABSOLUMENT être configuré avant de définir les routes
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ... puis vous définissez vos routes :
// app.use('/api/places', placeRoutes); 




const PORT = 5000;

app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
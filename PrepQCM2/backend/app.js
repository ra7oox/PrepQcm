require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Importer les routes
const authRoutes = require('./routes/auth');
const subjectsRoutes = require('./routes/subjects');
const quizRoutes = require('./routes/quiz');
const progressRoutes = require('./routes/progress');

// Initialiser Express
const app = express();

// Connexion à MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger pour le développement
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// Routes de base
app.get('/', (req, res) => {
  res.json({
    message: '🎓 Bienvenue sur l\'API Quiz Platform',
    version: '1.0.0',
    endpoints: {
      subjects: '/api/subjects',
      quiz: '/api/quiz',
      progress: '/api/progress'
    }
  });
});

// Routes API
app.use('/api/subjects', subjectsRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/auth', authRoutes);

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route non trouvée'
  });
});

// Gestionnaire d'erreurs
app.use(errorHandler);

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🚀 Serveur démarré avec succès!     ║
║   📡 Port: ${PORT}                       ║
║   🌍 Env: ${process.env.NODE_ENV || 'development'}              ║
║   📚 API: http://localhost:${PORT}     ║
╚════════════════════════════════════════╝
  `);
});
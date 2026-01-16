const express = require('express');
const router = express.Router();
const {
  getAllSubjects,
  getSubjectById,
  getLevelInfo
} = require('../controllers/subjectController');

// GET /api/subjects - Récupérer toutes les matières
router.get('/', getAllSubjects);

// GET /api/subjects/:id - Récupérer une matière spécifique
router.get('/:id', getSubjectById);

// GET /api/subjects/:id/levels/:levelNum - Récupérer info d'un niveau
router.get('/:id/levels/:levelNum', getLevelInfo);

module.exports = router;
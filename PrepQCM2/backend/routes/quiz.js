const express = require('express');
const router = express.Router();
const {
  startQuiz,
  submitQuiz
} = require('../controllers/quizController');

// GET /api/quiz/:subjectId/:levelNum - Démarrer un quiz
router.get('/:subjectId/:levelNum', startQuiz);

// POST /api/quiz/submit - Soumettre les réponses
router.post('/submit', submitQuiz);

module.exports = router;
const Subject = require('../models/Subject');
const Progress = require('../models/Progress');

// @desc    Démarrer un quiz (obtenir les questions)
// @route   GET /api/quiz/:subjectId/:levelNum
// @access  Public
exports.startQuiz = async (req, res) => {
  try {
    const { subjectId, levelNum } = req.params;
    const levelNumber = parseInt(levelNum);

    const subject = await Subject.findOne({ subject_id: subjectId });

    if (!subject) {
      return res.status(404).json({
        success: false,
        error: 'Matière non trouvée'
      });
    }

    const level = subject.levels.find(l => l.level_number === levelNumber);

    if (!level) {
      return res.status(404).json({
        success: false,
        error: 'Niveau non trouvé'
      });
    }

    // Retourner les questions sans les réponses correctes
    const questions = level.questions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options.map(opt => ({
        id: opt.id,
        text: opt.text
      }))
    }));

    res.status(200).json({
      success: true,
      data: {
        subject_name: subject.subject_name,
        level_number: level.level_number,
        difficulty: level.difficulty,
        title: level.title,
        passing_score: level.passing_score,
        total_questions: questions.length,
        questions
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors du démarrage du quiz',
      message: error.message
    });
  }
};

// @desc    Soumettre et corriger un quiz
// @route   POST /api/quiz/submit
// @access  Public
exports.submitQuiz = async (req, res) => {
  try {
    const { subjectId, levelNum, answers, userId } = req.body;
    const levelNumber = parseInt(levelNum);

    // Validation
    if (!subjectId || !levelNum || !answers) {
      return res.status(400).json({
        success: false,
        error: 'Données manquantes: subjectId, levelNum, et answers sont requis'
      });
    }

    // Récupérer la matière et le niveau
    const subject = await Subject.findOne({ subject_id: subjectId });

    if (!subject) {
      return res.status(404).json({
        success: false,
        error: 'Matière non trouvée'
      });
    }

    const level = subject.levels.find(l => l.level_number === levelNumber);

    if (!level) {
      return res.status(404).json({
        success: false,
        error: 'Niveau non trouvé'
      });
    }

    // Corriger les réponses
    let score = 0;
    const corrections = [];

    level.questions.forEach(question => {
      const userAnswer = answers[question._id];
      const correctOption = question.options.find(opt => opt.is_correct);

      const isCorrect = userAnswer === correctOption.id;
      if (isCorrect) score++;

      corrections.push({
        question_id: question._id,
        question: question.question,
        user_answer: userAnswer,
        correct_answer: correctOption.id,
        is_correct: isCorrect,
        options: question.options.map(opt => ({
          id: opt.id,
          text: opt.text,
          is_correct: opt.is_correct
        }))
      });
    });

    const passed = score >= level.passing_score;
    const percentage = (score / level.questions.length) * 100;

    // Sauvegarder la progression si userId est fourni
    if (userId) {
      let progress = await Progress.findOne({ user_id: userId, subject_id: subjectId });
      
      if (!progress) {
        progress = new Progress({
          user_id: userId,
          subject_id: subjectId,
          current_level: 1,
          levels_completed: [],
          scores: new Map()
        });
      }

      await progress.recordAttempt(levelNumber, score, level.passing_score);
    }

    res.status(200).json({
      success: true,
      data: {
        score,
        total_questions: level.questions.length,
        passing_score: level.passing_score,
        passed,
        percentage: percentage.toFixed(2),
        next_level_unlocked: passed ? levelNumber + 1 : null,
        corrections
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la soumission du quiz',
      message: error.message
    });
  }
};
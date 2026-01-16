const Subject = require('../models/Subject');

// @desc    Récupérer toutes les matières actives
// @route   GET /api/subjects
// @access  Public
exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ is_active: true })
      .select('-levels.questions.options.is_correct') // Ne pas exposer les réponses
      .sort({ subject_name: 1 });

    res.status(200).json({
      success: true,
      count: subjects.length,
      data: subjects.map(subject => ({
        subject_id: subject.subject_id,
        subject_name: subject.subject_name,
        subject_name_fr: subject.subject_name_fr,
        description: subject.description,
        icon: subject.icon,
        color: subject.color,
        total_levels: subject.total_levels,
        passing_score: subject.passing_score
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des matières',
      message: error.message
    });
  }
};

// @desc    Récupérer une matière par ID
// @route   GET /api/subjects/:id
// @access  Public
exports.getSubjectById = async (req, res) => {
  try {
    const subject = await Subject.findOne({ subject_id: req.params.id });

    if (!subject) {
      return res.status(404).json({
        success: false,
        error: 'Matière non trouvée'
      });
    }

    // Retourner sans les réponses correctes
    const subjectData = subject.toObject();
    subjectData.levels.forEach(level => {
      level.questions.forEach(question => {
        question.options = question.options.map(opt => ({
          id: opt.id,
          text: opt.text
        }));
      });
    });

    res.status(200).json({
      success: true,
      data: subjectData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération de la matière',
      message: error.message
    });
  }
};

// @desc    Récupérer les informations d'un niveau spécifique
// @route   GET /api/subjects/:id/levels/:levelNum
// @access  Public
exports.getLevelInfo = async (req, res) => {
  try {
    const { id, levelNum } = req.params;
    const levelNumber = parseInt(levelNum);

    const subject = await Subject.findOne({ subject_id: id });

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

    res.status(200).json({
      success: true,
      data: {
        level_number: level.level_number,
        difficulty: level.difficulty,
        title: level.title,
        passing_score: level.passing_score,
        total_questions: level.questions.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération du niveau',
      message: error.message
    });
  }
};
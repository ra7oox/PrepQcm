const Progress = require('../models/Progress');
const Subject = require('../models/Subject');

// @desc    الحصول على تقدم المستخدم في جميع المواد
// @route   GET /api/progress/:userId
// @access  Public
exports.getAllUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    const progressList = await Progress.find({ user_id: userId });

    res.status(200).json({
      success: true,
      data: progressList
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération de la progression',
      message: error.message
    });
  }
};

// @desc    الحصول على تقدم المستخدم في مادة معينة
// @route   GET /api/progress/:userId/:subjectId
// @access  Public
exports.getUserProgressBySubject = async (req, res) => {
  try {
    const { userId, subjectId } = req.params;

    let progress = await Progress.findOne({ 
      user_id: userId, 
      subject_id: subjectId 
    });

    // إذا لم يكن هناك تقدم، إنشاء واحد جديد
    if (!progress) {
      progress = new Progress({
        user_id: userId,
        subject_id: subjectId,
        current_level: 1,
        levels_completed: [],
        scores: new Map()
      });
      await progress.save();
    }

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération de la progression',
      message: error.message
    });
  }
};

// @desc    إعادة تعيين تقدم المستخدم في مادة
// @route   DELETE /api/progress/:userId/:subjectId
// @access  Public
exports.resetProgress = async (req, res) => {
  try {
    const { userId, subjectId } = req.params;

    await Progress.findOneAndDelete({ 
      user_id: userId, 
      subject_id: subjectId 
    });

    res.status(200).json({
      success: true,
      message: 'Progression réinitialisée'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la réinitialisation',
      message: error.message
    });
  }
};
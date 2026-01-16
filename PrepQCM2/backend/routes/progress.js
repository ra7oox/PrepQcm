const express = require('express');
const router = express.Router();
const {
  getAllUserProgress,
  getUserProgressBySubject,
  resetProgress
} = require('../controllers/progressController');

// GET /api/progress/:userId - جميع التقدم
router.get('/:userId', getAllUserProgress);

// GET /api/progress/:userId/:subjectId - تقدم مادة معينة
router.get('/:userId/:subjectId', getUserProgressBySubject);

// DELETE /api/progress/:userId/:subjectId - إعادة تعيين
router.delete('/:userId/:subjectId', resetProgress);

module.exports = router;
const mongoose = require('mongoose');

const OptionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  is_correct: {
    type: Boolean,
    required: true
  }
});

const QuestionSchema = new mongoose.Schema({
  _id: {
    type: String,
    required: true
  },
  question: {
    type: String,
    required: true
  },
  options: [OptionSchema]
});

const LevelSchema = new mongoose.Schema({
  level_number: {
    type: Number,
    required: true
  },
  difficulty: {
    type: String,
    required: true
  },
  title: String,
  passing_score: {
    type: Number,
    default: 15
  },
  questions: [QuestionSchema]
});

const SubjectSchema = new mongoose.Schema({
  subject_id: {
    type: String,
    required: true,
    unique: true
  },
  subject_name: {
    type: String,
    required: true
  },
  subject_name_fr: String,
  description: String,
  icon: String,
  color: String,
  total_levels: {
    type: Number,
    required: true
  },
  passing_score: {
    type: Number,
    default: 15
  },
  questions_per_level: {
    type: Number,
    default: 20
  },
  is_active: {
    type: Boolean,
    default: true
  },
  levels: [LevelSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Subject', SubjectSchema);
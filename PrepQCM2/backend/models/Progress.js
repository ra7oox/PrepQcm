const mongoose = require('mongoose');

const LevelScoreSchema = new mongoose.Schema({
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 20
  },
  attempts: {
    type: Number,
    default: 1
  },
  passed: {
    type: Boolean,
    required: true
  },
  last_attempt: {
    type: Date,
    default: Date.now
  }
});

const ProgressSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject_id: {
    type: String,
    required: true
  },
  current_level: {
    type: Number,
    default: 1
  },
  levels_completed: [{
    type: Number
  }],
  scores: {
    type: Map,
    of: LevelScoreSchema
  },
  total_questions_answered: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index composé pour recherche rapide
ProgressSchema.index({ user_id: 1, subject_id: 1 }, { unique: true });

// Méthode pour enregistrer un résultat
ProgressSchema.methods.recordAttempt = function(level, score, passingScore = 15) {
  const passed = score >= passingScore;
  
  // Mettre à jour ou créer le score du niveau
  const levelKey = level.toString();
  const currentScore = this.scores.get(levelKey);
  
  if (currentScore) {
    currentScore.score = Math.max(currentScore.score, score);
    currentScore.attempts += 1;
    currentScore.passed = currentScore.passed || passed;
    currentScore.last_attempt = new Date();
  } else {
    this.scores.set(levelKey, {
      score,
      attempts: 1,
      passed,
      last_attempt: new Date()
    });
  }
  
  // Si réussi, ajouter à la liste des niveaux complétés
  if (passed && !this.levels_completed.includes(level)) {
    this.levels_completed.push(level);
    this.levels_completed.sort((a, b) => a - b);
    
    // Débloquer le niveau suivant
    this.current_level = Math.max(this.current_level, level + 1);
  }
  
  this.total_questions_answered += 20;
  
  return this.save();
};

// Méthode pour vérifier si un niveau est débloqué
ProgressSchema.methods.isLevelUnlocked = function(level) {
  if (level === 1) return true;
  return this.levels_completed.includes(level - 1);
};

module.exports = mongoose.model('Progress', ProgressSchema);
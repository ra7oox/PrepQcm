const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Le nom d\'utilisateur est requis'],
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email invalide']
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    minlength: 6
  },
  enrolled_subjects: [{
    type: String
  }]
}, {
  timestamps: true
});

// Méthode pour ajouter une matière
UserSchema.methods.enrollSubject = function(subjectId) {
  if (!this.enrolled_subjects.includes(subjectId)) {
    this.enrolled_subjects.push(subjectId);
  }
  return this.save();
};

// Méthode pour retirer une matière
UserSchema.methods.unenrollSubject = function(subjectId) {
  this.enrolled_subjects = this.enrolled_subjects.filter(
    id => id !== subjectId
  );
  return this.save();
};

module.exports = mongoose.model('User', UserSchema);
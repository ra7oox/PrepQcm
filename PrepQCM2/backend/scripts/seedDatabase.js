require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Subject = require('../models/Subject');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connecté');
  } catch (error) {
    console.error('❌ Erreur de connexion:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Début du seeding...\n');

    // Supprimer les données existantes
    await Subject.deleteMany({});
    console.log('🗑️  Anciennes données supprimées\n');

    // Charger subjects.json
    const subjectsPath = path.join(__dirname, '../data/subjects.json');
    
    if (!fs.existsSync(subjectsPath)) {
      console.error('❌ Fichier subjects.json non trouvé dans data/');
      process.exit(1);
    }

    const subjectsData = JSON.parse(fs.readFileSync(subjectsPath, 'utf-8'));

    // Charger et insérer chaque matière
    for (const subjectConfig of subjectsData.subjects) {
      if (!subjectConfig.is_active) continue;

      const dataPath = path.join(__dirname, '../data', subjectConfig.file);
      
      if (!fs.existsSync(dataPath)) {
        console.log(`⚠️  Fichier ${subjectConfig.file} non trouvé, ignoré`);
        continue;
      }

      const subjectData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

      // Transformer les levels de objet à array si nécessaire
      let levelsArray = subjectData.levels;
      if (!Array.isArray(levelsArray)) {
        // Si levels est un objet avec clés numériques (ex: {"1": {...}, "2": {...}})
        levelsArray = Object.keys(levelsArray)
          .sort((a, b) => parseInt(a) - parseInt(b))
          .map(key => levelsArray[key]);
      }

      const subject = await Subject.create({
        subject_id: subjectData.subject_id,
        subject_name: subjectData.subject_name,
        subject_name_fr: subjectData.subject_name_fr || subjectData.subject_name,
        description: subjectData.description,
        icon: subjectData.icon || subjectConfig.icon,
        color: subjectConfig.color,
        total_levels: subjectData.total_levels,
        passing_score: subjectData.passing_score,
        questions_per_level: subjectData.questions_per_level,
        is_active: subjectConfig.is_active,
        levels: levelsArray
      });

      console.log(`✅ ${subject.subject_name} ajouté avec ${subject.levels.length} niveaux`);
      console.log(`   - Total questions: ${subject.levels.reduce((acc, l) => acc + l.questions.length, 0)}`);
    }

    console.log('\n🎉 Seeding terminé avec succès!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error.message);
    console.error(error);
    process.exit(1);
  }
};

// Exécuter
connectDB().then(() => seedDatabase());
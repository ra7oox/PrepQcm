import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storage, QuizAPI, ProgressAPI, AuthAPI } from '../services/api';
import Header from '../components/Header';
import Icon from '../components/Icon';

const Subjects = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [allSubjects, setAllSubjects] = useState([]);
  const [enrolledSubjects, setEnrolledSubjects] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initSubjects();
  }, []);

  const initSubjects = async () => {
    const user = Storage.getCurrentUser();
    
    if (!user) {
      navigate('/');
      return;
    }

    setCurrentUser(user);
    setEnrolledSubjects(user.enrolled_subjects || []);

    try {
      // Load subjects
      const subjects = await QuizAPI.getAllSubjects();
      setAllSubjects(subjects);

      // Load progress
      const progress = await ProgressAPI.getAllUserProgress(user.userId);
      setProgressData(progress);
    } catch (error) {
      console.error('Error loading data:', error);
      // Mock data avec chemins d'images
      const mockSubjects = [
        { subject_id: 'python', subject_name: 'Python', icon: '/images/subjects/python.png', total_levels: 10 },
        { subject_id: 'java', subject_name: 'Java', icon: '/images/subjects/java.png', total_levels: 8 },
        { subject_id: 'cpp', subject_name: 'C++', icon: '/images/subjects/cpp.png', total_levels: 12 },
        { subject_id: 'sql', subject_name: 'SQL', icon: '/images/subjects/sql.png', total_levels: 6 }
      ];
      setAllSubjects(mockSubjects);

      const mockProgress = [
        { subject_id: 'python', current_level: 3, levels_completed: [1, 2] }
      ];
      setProgressData(mockProgress);
    }

    setLoading(false);
  };

  const addSubject = async (subjectId) => {
    const newEnrolled = [...enrolledSubjects, subjectId];
    setEnrolledSubjects(newEnrolled);

    try {
      await AuthAPI.updateEnrolledSubjects(currentUser.userId, newEnrolled);
      const updatedUser = { ...currentUser, enrolled_subjects: newEnrolled };
      Storage.setCurrentUser(updatedUser);
      setCurrentUser(updatedUser);
    } catch (error) {
      console.error('Error adding subject:', error);
    }
  };

  const removeSubject = async (subjectId, subjectName) => {
    if (!window.confirm(`Supprimer "${subjectName}" ?\n\nTa progression sera conservée.`)) {
      return;
    }

    const newEnrolled = enrolledSubjects.filter(id => id !== subjectId);
    setEnrolledSubjects(newEnrolled);

    try {
      await AuthAPI.updateEnrolledSubjects(currentUser.userId, newEnrolled);
      const updatedUser = { ...currentUser, enrolled_subjects: newEnrolled };
      Storage.setCurrentUser(updatedUser);
      setCurrentUser(updatedUser);
    } catch (error) {
      console.error('Error removing subject:', error);
    }
  };

  const handleSubjectClick = (subjectId) => {
    sessionStorage.setItem('selectedSubject', subjectId);
    navigate('/quiz');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl">Chargement...</p>
        </div>
      </div>
    );
  }

  const mySubjects = allSubjects.filter(s => enrolledSubjects.includes(s.subject_id));
  const availableSubjects = allSubjects.filter(s => !enrolledSubjects.includes(s.subject_id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header activeTab="matieres" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 text-center">
          <Icon name="book" size={64} className="mx-auto mb-4 text-indigo-600" />
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Gestion des Matières
          </h1>
          <p className="text-xl text-gray-600">Personnalise ton parcours d'apprentissage</p>
        </div>

        {/* My Active Subjects */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex items-center mb-6">
            <Icon name="book" size={32} className="mr-3 text-green-600" />
            <h2 className="text-3xl font-bold">Mes Matières Actives</h2>
          </div>

          {mySubjects.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-2">Aucune matière sélectionnée</h3>
              <p className="text-gray-600">Commence par ajouter des matières ci-dessous</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mySubjects.map(subject => {
                const progress = progressData.find(p => p.subject_id === subject.subject_id);
                const completed = progress?.levels_completed?.length || 0;
                const currentLevel = progress?.current_level || 1;
                const total = subject.total_levels;
                const percent = Math.round((completed / total) * 100);

                return (
                  <div 
                    key={subject.subject_id}
                    className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all group relative"
                  >
                    {/* Remove Button */}
                    <button
                      onClick={() => removeSubject(subject.subject_id, subject.subject_name)}
                      className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:scale-110 flex items-center justify-center"
                    >
                      <Icon name="trash" size={20} />
                    </button>

                    <div className="flex items-center mb-4">
                      {/* Image au lieu d'emoji */}
                      <img 
                        src={subject.icon} 
                        alt={subject.subject_name}
                        className="w-16 h-16 object-contain mr-4"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <div className="text-5xl mr-4 hidden">📘</div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold">{subject.subject_name}</h3>
                        <span className="text-indigo-600 font-semibold text-sm">
                          Niveau {currentLevel}/{total}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progression</span>
                        <span className="font-bold text-indigo-600">{percent}%</span>
                      </div>
                      <div className="w-full h-3 bg-indigo-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Actions */}
                    <button 
                      onClick={() => handleSubjectClick(subject.subject_id)}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Continuer</span>
                      <Icon name="chevron" size={20} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Available Subjects to Add */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center mb-6">
            <Icon name="plus" size={32} className="mr-3 text-green-600" />
            <h2 className="text-3xl font-bold">Ajouter des Matières</h2>
          </div>

          {availableSubjects.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-2">Toutes les matières sont ajoutées !</h3>
              <p className="text-gray-600">Tu as sélectionné toutes les matières disponibles</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {availableSubjects.map(subject => {
                const descriptions = {
                  python: 'Langage polyvalent et puissant',
                  java: 'POO professionnelle',
                  cpp: 'Performance maximale',
                  sql: 'Bases de données',
                  react: 'Bibliothèque JavaScript pour UI'
                };

                return (
                  <div 
                    key={subject.subject_id}
                    onClick={() => addSubject(subject.subject_id)}
                    className="bg-white border-2 border-dashed border-gray-300 hover:border-indigo-500 hover:border-solid rounded-2xl p-6 cursor-pointer transition-all hover:shadow-xl hover:scale-105 text-center group"
                  >
                    {/* Image au lieu d'emoji */}
                    <div className="mb-4 flex justify-center">
                      <img 
                        src={subject.icon} 
                        alt={subject.subject_name}
                        className="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <div className="text-6xl hidden">📘</div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{subject.subject_name}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {descriptions[subject.subject_id] || 'Nouvelle compétence'}
                    </p>
                    <div className="flex items-center justify-center space-x-2 text-indigo-600 font-semibold mb-4">
                      <Icon name="chart" size={18} />
                      <span>{subject.total_levels} niveaux</span>
                    </div>
                    <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center space-x-2">
                      <Icon name="plus" size={20} />
                      <span>Ajouter</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Subjects;
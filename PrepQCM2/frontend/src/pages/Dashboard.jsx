import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storage, QuizAPI, ProgressAPI, AuthAPI } from '../services/api';
import Header from '../components/Header';
import Icon from '../components/Icon';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [allSubjects, setAllSubjects] = useState([]);
  const [enrolledSubjects, setEnrolledSubjects] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('accueil');

  useEffect(() => {
    initDashboard();
  }, []);

  const initDashboard = async () => {
    const user = Storage.getCurrentUser();
    
    if (!user) {
      navigate('/');
      return;
    }
    
    setCurrentUser(user);

    // Load subjects
    try {
      const subjects = await QuizAPI.getAllSubjects();
      setAllSubjects(subjects);
    } catch (error) {
      console.error('Error loading subjects:', error);
      // Mock data avec chemins d'images
      const mockSubjects = [
        { subject_id: 'python', subject_name: 'Python', icon: '/images/subjects/python.png', total_levels: 10 },
        { subject_id: 'java', subject_name: 'Java', icon: '/images/subjects/java.png', total_levels: 8 },
        { subject_id: 'cpp', subject_name: 'C++', icon: '/images/subjects/cpp.png', total_levels: 12 },
        { subject_id: 'sql', subject_name: 'SQL', icon: '/images/subjects/sql.png', total_levels: 6 }
      ];
      setAllSubjects(mockSubjects);
    }

    // Load progress
    try {
      const progress = await ProgressAPI.getAllUserProgress(user.userId);
      setProgressData(progress);
    } catch (error) {
      console.error('Error loading progress:', error);
      const mockProgress = [
        { subject_id: 'python', current_level: 3, levels_completed: [1, 2], total_questions_answered: 40 },
        { subject_id: 'java', current_level: 2, levels_completed: [1], total_questions_answered: 20 }
      ];
      setProgressData(mockProgress);
    }

    setEnrolledSubjects(user.enrolled_subjects || []);
    setLoading(false);
  };

  const handleSelectSubject = async (subjectId) => {
    const newEnrolled = [...enrolledSubjects, subjectId];
    setEnrolledSubjects(newEnrolled);

    try {
      await AuthAPI.updateEnrolledSubjects(currentUser.userId, newEnrolled);
      const updatedUser = { ...currentUser, enrolled_subjects: newEnrolled };
      Storage.setCurrentUser(updatedUser);
      setCurrentUser(updatedUser);
    } catch (error) {
      console.error('Error updating subjects:', error);
    }
  };

  const isNewUser = enrolledSubjects.length === 0;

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'accueil' && (
          <>
            {isNewUser ? (
              <NewUserView 
                currentUser={currentUser} 
                allSubjects={allSubjects} 
                onSelectSubject={handleSelectSubject}
              />
            ) : (
              <ActiveUserView 
                currentUser={currentUser}
                allSubjects={allSubjects}
                enrolledSubjects={enrolledSubjects}
                progressData={progressData}
              />
            )}
          </>
        )}

        {activeTab === 'matieres' && (
          <div className="text-center text-white py-20">
            <div className="inline-block mb-4"><Icon name="book" size={64} /></div>
            <h2 className="text-3xl font-bold mb-2">Page Matières</h2>
            <p className="text-xl opacity-90">Bientôt disponible...</p>
          </div>
        )}

        {activeTab === 'apropos' && (
          <div className="text-center text-white py-20">
            <div className="inline-block mb-4"><Icon name="info" size={64} /></div>
            <h2 className="text-3xl font-bold mb-2">À propos de PrepQcm</h2>
            <p className="text-xl opacity-90">Plateforme d'apprentissage interactive</p>
          </div>
        )}
      </main>
    </div>
  );
};

// New User View
const NewUserView = ({ currentUser, allSubjects, onSelectSubject }) => {
  const descriptions = {
    python: 'Langage polyvalent, idéal pour débuter',
    java: 'POO robuste et professionnelle',
    cpp: 'Performance et contrôle système',
    sql: 'Gestion de bases de données',
    react: 'Bibliothèque JavaScript pour UI'
  };

  return (
    <>
      <div className="bg-white rounded-3xl shadow-2xl p-12 mb-8 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Bienvenue <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{currentUser?.username}</span>! 🎉
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Commence ton parcours en choisissant tes matières
        </p>
        <div className="flex justify-center space-x-8 flex-wrap gap-4">
          {[
            { icon: '📚', text: 'Plusieurs matières' },
            { icon: '🎯', text: 'Niveaux progressifs' },
            { icon: '🏆', text: 'Suivi en temps réel' }
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center space-x-2 bg-indigo-50 px-6 py-3 rounded-full">
              <span className="text-2xl">{feature.icon}</span>
              <span className="font-semibold text-indigo-700">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 flex items-center justify-center">
          <span className="text-4xl mr-3">🎓</span>
          Choisis tes matières
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allSubjects.map(subject => (
            <div
              key={subject.subject_id}
              onClick={() => onSelectSubject(subject.subject_id)}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-transparent hover:border-indigo-500 rounded-2xl p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-xl"
            >
              <div className="text-center">
                {/* Image au lieu d'emoji */}
                <div className="mb-4 flex justify-center">
                  <img 
                    src={subject.icon} 
                    alt={subject.subject_name}
                    className="w-20 h-20 object-contain"
                    onError={(e) => {
                      // Fallback en cas d'erreur de chargement
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="text-6xl hidden">📘</div>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{subject.subject_name}</h3>
                <p className="text-gray-600 text-sm mb-4 min-h-[40px]">
                  {descriptions[subject.subject_id] || 'Description à venir'}
                </p>
                <div className="flex items-center justify-center space-x-2 text-indigo-600 font-semibold mb-4">
                  <Icon name="chart" size={18} />
                  <span>{subject.total_levels} niveaux</span>
                </div>
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all">
                  Commencer →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// Active User View
const ActiveUserView = ({ currentUser, allSubjects, enrolledSubjects, progressData }) => {
  const navigate = useNavigate();
  const mySubjects = allSubjects.filter(s => enrolledSubjects.includes(s.subject_id));

  const handleSubjectClick = (subjectId) => {
    sessionStorage.setItem('selectedSubject', subjectId);
    navigate('/quiz');
  };

  return (
    <>
      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">
          Bonjour <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{currentUser?.username}</span>! 👋
        </h1>
        <p className="text-xl text-gray-600">Prêt à continuer ton apprentissage ?</p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold flex items-center">
            <Icon name="book" size={32} />
            <span className="ml-3">Mes Matières</span>
          </h2>
          <button 
            onClick={() => navigate('/subjects')}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all"
          >
            <Icon name="plus" size={20} />
            <span>Gérer</span>
          </button>
        </div>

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
                onClick={() => handleSubjectClick(subject.subject_id)}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  {/* Image au lieu d'emoji */}
                  <img 
                    src={subject.icon} 
                    alt={subject.subject_name}
                    className="w-16 h-16 object-contain"
                    onError={(e) => {
                      // Fallback en cas d'erreur de chargement
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="text-6xl hidden">📘</div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600">{percent}%</div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{subject.subject_name}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Niveau</span>
                    <span className="font-bold text-indigo-600">{currentLevel}/{total}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Complétés</span>
                    <span className="font-bold text-indigo-600">{completed} niveaux</span>
                  </div>
                </div>

                <div className="w-full h-2 bg-indigo-200 rounded-full mb-4">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all">
                  {completed === 0 ? 'Commencer' : 'Continuer'} →
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: 'plus', title: 'Ajouter', desc: 'Nouvelles matières', path: '/subjects' },
          { icon: 'chart', title: 'Statistiques', desc: 'Ta progression', path: '/statistics' },
          { icon: 'user', title: 'Profil', desc: 'Ton compte', path: '/profile' }
        ].map((action, idx) => (
          <div
            key={idx}
            onClick={() => navigate(action.path)}
            className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-4">
              <Icon name={action.icon} size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">{action.title}</h3>
            <p className="text-gray-600">{action.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storage, QuizAPI, ProgressAPI } from '../services/api';
import Header from '../components/Header';
import Icon from '../components/Icon';

const Statistics = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [allSubjects, setAllSubjects] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initStatistics();
  }, []);

  const initStatistics = async () => {
    const user = Storage.getCurrentUser();
    
    if (!user) {
      navigate('/');
      return;
    }

    setCurrentUser(user);

    try {
      // Load subjects
      const subjects = await QuizAPI.getAllSubjects();
      setAllSubjects(subjects);

      // Load progress
      const progress = await ProgressAPI.getAllUserProgress(user.userId);
      setProgressData(progress);
    } catch (error) {
      console.error('Error loading statistics:', error);
      // Mock data avec chemins d'images
      const mockSubjects = [
        { subject_id: 'python', subject_name: 'Python', icon: '/images/subjects/python.png', total_levels: 10 },
        { subject_id: 'java', subject_name: 'Java', icon: '/images/subjects/java.png', total_levels: 8 }
      ];
      const mockProgress = [
        { 
          subject_id: 'python', 
          current_level: 3, 
          levels_completed: [1, 2], 
          total_questions_answered: 40,
          scores: {
            '1': { score: 18, passed: true, attempts: 1 },
            '2': { score: 16, passed: true, attempts: 2 }
          }
        },
        { 
          subject_id: 'java', 
          current_level: 2, 
          levels_completed: [1], 
          total_questions_answered: 20,
          scores: {
            '1': { score: 17, passed: true, attempts: 1 }
          }
        }
      ];
      setAllSubjects(mockSubjects);
      setProgressData(mockProgress);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl">Chargement de tes statistiques...</p>
        </div>
      </div>
    );
  }

  const hasNoData = progressData.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header activeTab="statistiques" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 text-center">
          <Icon name="chart" size={64} className="mx-auto mb-4 text-indigo-600" />
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Mes Statistiques
          </h1>
          <p className="text-xl text-gray-600">Analyse détaillée de ta progression</p>
        </div>

        {hasNoData ? (
          <NoDataView navigate={navigate} />
        ) : (
          <StatsView 
            currentUser={currentUser}
            allSubjects={allSubjects}
            progressData={progressData}
            navigate={navigate}
          />
        )}
      </main>
    </div>
  );
};

// No Data View
const NoDataView = ({ navigate }) => (
  <div className="bg-white rounded-3xl shadow-2xl p-20 text-center">
    <div className="text-8xl mb-6">📊</div>
    <h2 className="text-3xl font-bold mb-4">Pas encore de statistiques</h2>
    <p className="text-xl text-gray-600 mb-8">
      Commence à répondre aux quiz pour voir tes performances !
    </p>
    <button 
      onClick={() => navigate('/dashboard')}
      className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:shadow-2xl transition-all"
    >
      Commencer maintenant
    </button>
  </div>
);

// Stats View
const StatsView = ({ currentUser, allSubjects, progressData, navigate }) => {
  // Calculate global stats
  const totalSubjects = currentUser.enrolled_subjects?.length || 0;
  const totalCompleted = progressData.reduce((sum, p) => sum + (p.levels_completed?.length || 0), 0);
  const totalQuestions = progressData.reduce((sum, p) => sum + (p.total_questions_answered || 0), 0);

  let totalAttempts = 0;
  let totalPassed = 0;
  progressData.forEach(p => {
    if (p.scores) {
      Object.values(p.scores).forEach(score => {
        totalAttempts++;
        if (score.passed) totalPassed++;
      });
    }
  });
  const successRate = totalAttempts > 0 ? Math.round((totalPassed / totalAttempts) * 100) : 0;

  const handleSubjectClick = (subjectId) => {
    sessionStorage.setItem('selectedSubject', subjectId);
    navigate('/quiz');
  };

  return (
    <>
      {/* Global Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: 'book', label: 'Matières actives', value: totalSubjects, color: 'from-blue-500 to-cyan-500' },
          { icon: 'chart', label: 'Niveaux réussis', value: totalCompleted, color: 'from-green-500 to-emerald-500' },
          { icon: 'chart', label: 'Questions totales', value: totalQuestions, color: 'from-purple-500 to-pink-500' },
          { icon: 'chart', label: 'Taux de réussite', value: successRate + '%', color: 'from-orange-500 to-red-500' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
              <Icon name={stat.icon} size={32} />
            </div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">{stat.value}</div>
            <div className="text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Subject Stats */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
        <h2 className="text-3xl font-bold mb-6 flex items-center">
          <Icon name="chart" size={32} className="mr-3 text-indigo-600" />
          Progression par Matière
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {progressData.map(progress => {
            const subject = allSubjects.find(s => s.subject_id === progress.subject_id);
            if (!subject) return null;

            const completed = progress.levels_completed?.length || 0;
            const total = subject.total_levels;
            const percent = Math.round((completed / total) * 100);

            let bestScore = 0;
            if (progress.scores) {
              Object.values(progress.scores).forEach(score => {
                if (score.score > bestScore) bestScore = score.score;
              });
            }

            return (
              <div 
                key={progress.subject_id}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all"
              >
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
                  
                  <div>
                    <h3 className="text-2xl font-bold">{subject.subject_name}</h3>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Niveau actuel</span>
                    <span className="font-bold text-indigo-600">{progress.current_level}/{total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Progression</span>
                    <span className="font-bold text-indigo-600">{percent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Meilleur score</span>
                    <span className="font-bold text-green-600">{bestScore}/20</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Questions</span>
                    <span className="font-bold text-indigo-600">{progress.total_questions_answered || 0}</span>
                  </div>
                </div>

                <div className="w-full h-3 bg-indigo-200 rounded-full mb-4">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <button 
                  onClick={() => handleSubjectClick(subject.subject_id)}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
                >
                  Voir les détails →
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Details */}
      <div className="bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 flex items-center">
          <Icon name="chart" size={32} className="mr-3 text-indigo-600" />
          Performances Détaillées
        </h2>
        
        <div className="space-y-8">
          {progressData.map(progress => {
            const subject = allSubjects.find(s => s.subject_id === progress.subject_id);
            if (!subject || !progress.scores) return null;

            return (
              <div key={progress.subject_id} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  {/* Image au lieu d'emoji */}
                  <img 
                    src={subject.icon} 
                    alt={subject.subject_name}
                    className="w-12 h-12 object-contain mr-3"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'inline';
                    }}
                  />
                  <span className="text-4xl mr-3 hidden">📘</span>
                  {subject.subject_name}
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {Object.entries(progress.scores).map(([level, score]) => (
                    <div 
                      key={level}
                      className={`rounded-xl p-4 border-2 ${
                        score.passed 
                          ? 'bg-green-50 border-green-500' 
                          : 'bg-red-50 border-red-500'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-700">Niveau {level}</span>
                        <Icon 
                          name={score.passed ? 'check' : 'x'} 
                          size={20} 
                          className={score.passed ? 'text-green-600' : 'text-red-600'}
                        />
                      </div>
                      <div className={`text-3xl font-bold mb-1 ${
                        score.passed ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {score.score}/20
                      </div>
                      <div className="text-sm text-gray-600">
                        {score.attempts || 1} tentative(s)
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Statistics;
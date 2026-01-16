import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storage, ProgressAPI } from '../services/api';
import Header from '../components/Header';
import Icon from '../components/Icon';

const Profile = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initProfile();
  }, []);

  const initProfile = async () => {
    const user = Storage.getCurrentUser();
    
    if (!user) {
      navigate('/');
      return;
    }

    setCurrentUser(user);

    try {
      const progress = await ProgressAPI.getAllUserProgress(user.userId);
      setProgressData(progress);
    } catch (error) {
      console.error('Error loading progress:', error);
      // Mock data
      const mockProgress = [
        { subject_id: 'python', levels_completed: [1, 2], total_questions_answered: 40 },
        { subject_id: 'java', levels_completed: [1], total_questions_answered: 20 }
      ];
      setProgressData(mockProgress);
    }

    setLoading(false);
  };

  const logout = () => {
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      Storage.logout();
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl">Chargement de ton profil...</p>
        </div>
      </div>
    );
  }

  const totalSubjects = currentUser?.enrolled_subjects?.length || 0;
  const totalCompleted = progressData.reduce((sum, p) => sum + (p.levels_completed?.length || 0), 0);
  const totalQuestions = progressData.reduce((sum, p) => sum + (p.total_questions_answered || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-8 text-center">
          <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-5xl mx-auto mb-6 shadow-2xl">
            {currentUser?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <h1 className="text-4xl font-bold mb-2">{currentUser?.username || 'Utilisateur'}</h1>
          <p className="text-xl text-gray-600 mb-4">{currentUser?.email || 'email@example.com'}</p>
          <div className="flex justify-center space-x-4 flex-wrap gap-2">
            <span className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 px-5 py-2 rounded-full font-semibold">
              🎓 Étudiant
            </span>
            <span className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-5 py-2 rounded-full font-semibold">
              Membre depuis 2025
            </span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: 'book', label: 'Matières suivies', value: totalSubjects, color: 'from-blue-500 to-cyan-500' },
            { icon: 'chart', label: 'Niveaux réussis', value: totalCompleted, color: 'from-green-500 to-emerald-500' },
            { icon: 'info', label: 'Questions répondues', value: totalQuestions, color: 'from-purple-500 to-pink-500' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl text-center hover:scale-105 transition-transform">
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-4`}>
                <Icon name={stat.icon} size={32} />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <Icon name="user" size={32} className="mr-3 text-indigo-600" />
            Informations du compte
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Nom d'utilisateur", value: currentUser?.username || 'N/A' },
              { label: "Email", value: currentUser?.email || 'N/A' },
              { label: "Matières inscrites", value: `${totalSubjects} matière(s)` },
              { label: "Compte créé le", value: currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('fr-FR') : 'Non disponible' }
            ].map((info, idx) => (
              <div key={idx} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4">
                <div className="text-sm text-gray-600 mb-1">{info.label}</div>
                <div className="text-lg font-bold text-gray-800">{info.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <Icon name="user" size={32} className="mr-3 text-indigo-600" />
            Paramètres
          </h2>
          <div className="space-y-4">
            {[
              { icon: 'info', title: 'Notifications', desc: 'Gérer les notifications', color: 'from-yellow-500 to-orange-500' },
              { icon: 'info', title: 'Thème', desc: "Personnaliser l'apparence", color: 'from-pink-500 to-rose-500' },
              { icon: 'info', title: 'Sécurité', desc: 'Changer le mot de passe', color: 'from-red-500 to-pink-500' }
            ].map((setting, idx) => (
              <div 
                key={idx}
                onClick={() => alert('Fonctionnalité à venir')}
                className="flex items-center justify-between p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${setting.color} rounded-xl flex items-center justify-center text-white`}>
                    <Icon name={setting.icon} size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{setting.title}</h4>
                    <p className="text-gray-600 text-sm">{setting.desc}</p>
                  </div>
                </div>
                <Icon name="chevron" size={24} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-red-200">
          <h2 className="text-3xl font-bold mb-6 flex items-center text-red-600">
            <span className="text-4xl mr-3">⚠️</span>
            Zone de danger
          </h2>
          <button 
            onClick={logout}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-8 rounded-xl hover:shadow-2xl transition-all text-lg flex items-center justify-center space-x-3 hover:scale-105"
          >
            <Icon name="logout" size={24} />
            <span>Déconnexion</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Profile;
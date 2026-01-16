import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Storage } from '../services/api';

const Landing = () => {
  const navigate = useNavigate();

  // إذا كان المستخدم مسجل دخول، انتقل مباشرة إلى Dashboard
  useEffect(() => {
    if (Storage.isLoggedIn()) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Header independant */}
      <header className="bg-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center shadow-lg">
                <img 
                  src="/logo.jpg" 
                  alt="PrepQcm Logo" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden">P</span>
              </div>
              <span className="text-2xl font-bold text-white">
                PrepQcm
              </span>
            </div>

            {/* Buttons Desktop */}
            <div className="hidden sm:flex items-center space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-2 text-white font-semibold hover:bg-white/20 rounded-xl transition-all"
              >
                Connexion
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded-xl hover:shadow-2xl transition-all"
              >
                Inscription
              </button>
            </div>

            {/* Buttons Mobile */}
            <div className="flex sm:hidden items-center space-x-2">
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-white text-sm font-semibold hover:bg-white/20 rounded-lg transition-all"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="px-4 py-2 bg-white text-indigo-600 text-sm font-semibold rounded-lg hover:shadow-xl transition-all"
              >
                Signup
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Maîtrise la programmation
            <br />
            <span className="bg-white/20 px-4 py-2 rounded-2xl inline-block mt-2">
              avec PrepQcm
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Apprends Python, Java, C++, SQL et plus à travers des quiz progressifs et interactifs
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-4 bg-white text-indigo-600 font-bold text-lg rounded-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              Commencer gratuitement 🚀
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-white/20 backdrop-blur-md text-white font-bold text-lg rounded-xl hover:bg-white/30 transition-all"
            >
              J'ai déjà un compte
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {[
            {
              icon: '📚',
              title: 'Multiples Langages',
              desc: 'Python, Java, C++, SQL et plus encore'
            },
            {
              icon: '🎯',
              title: 'Niveaux Progressifs',
              desc: 'De débutant à expert, à ton rythme'
            },
            {
              icon: '📊',
              title: 'Suivi en Temps Réel',
              desc: 'Statistiques détaillées de ta progression'
            }
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-center hover:bg-white/20 transition-all hover:scale-105"
            >
              <div className="text-5xl sm:text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/80 text-sm sm:text-base">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* How it Works */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Comment ça marche ?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { num: '1', title: 'Inscris-toi', desc: 'Crée ton compte gratuitement' },
              { num: '2', title: 'Choisis tes matières', desc: 'Sélectionne ce que tu veux apprendre' },
              { num: '3', title: 'Commence les quiz', desc: '20 questions par niveau' },
              { num: '4', title: 'Progresse', desc: 'Débloque les niveaux suivants' }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center text-3xl sm:text-4xl font-bold text-indigo-600 mx-auto mb-4 shadow-xl">
                  {step.num}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-white/80 text-sm sm:text-base">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Prêt à commencer ?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Rejoins des milliers d'étudiants qui apprennent avec PrepQcm
          </p>
          <button
            onClick={() => navigate('/signup')}
            className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg sm:text-xl rounded-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Créer mon compte gratuitement
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/60">
          <p>© 2025 PrepQcm - Tous droits réservés</p>
        </div>
      </main>
    </div>
  );
};

export default Landing;
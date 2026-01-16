import Header from '../components/Header';
import Icon from '../components/Icon';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header activeTab="apropos" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-10 lg:p-12 mb-6 sm:mb-8 text-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl sm:rounded-3xl overflow-hidden flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-2xl bg-white">
            <img 
              src="/logo.png" 
              alt="PrepQcm Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            PrepQcm
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-3 sm:mb-4 px-4">
            Ta plateforme d'apprentissage interactive
          </p>
          <div className="inline-block bg-indigo-100 text-indigo-700 px-4 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base">
            Version 1.0.0
          </div>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 mb-6 sm:mb-8">
          <div className="text-center mb-4 sm:mb-6">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">🎯</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800">Notre Mission</h2>
          </div>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto px-4">
            PrepQcm a été créé pour aider les étudiants en informatique à maîtriser les langages de programmation 
            de manière progressive et ludique. Notre plateforme offre une expérience d'apprentissage structurée 
            avec des niveaux adaptés à chaque progression.
          </p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 mb-6 sm:mb-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">✨</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Fonctionnalités</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: '📚', title: 'Multiples Matières', desc: 'Python, Java, C++, SQL et plus' },
              { icon: '📊', title: 'Niveaux Progressifs', desc: 'De débutant à expert' },
              { icon: '🏆', title: 'Suivi Personnalisé', desc: 'Statistiques détaillées' },
              { icon: '🎯', title: 'Quiz Interactifs', desc: 'QCM adaptés à ton niveau' },
              { icon: '✅', title: 'Correction Immédiate', desc: 'Apprends de tes erreurs' },
              { icon: '🔒', title: 'Système de Niveaux', desc: 'Débloque de nouveaux défis' }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 border border-indigo-100"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 mb-6 sm:mb-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">❓</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Comment ça marche ?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {[
              { number: 1, title: 'Choisis tes matières', desc: 'Sélectionne les langages' },
              { number: 2, title: 'Commence au niveau 1', desc: 'Plusieurs niveaux de difficulté' },
              { number: 3, title: 'Réponds aux questions', desc: '20 questions par niveau' },
              { number: 4, title: 'Obtiens 15/20 minimum', desc: 'Débloque le suivant' }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center w-full hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white text-indigo-600 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-3 sm:mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm opacity-90">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute text-3xl text-indigo-600 font-bold" style={{marginLeft: '280px', marginTop: '80px'}}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 mb-6 sm:mb-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">📧</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800">Contact</h2>
            <p className="text-base sm:text-lg text-gray-600 px-4">
              Des questions ? Des suggestions ? N'hésite pas à nous contacter !
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            {[
              { icon: 'info', text: 'Email', action: () => alert('Email: contact@prepqcm.com') },
              { icon: 'user', text: 'Support', action: () => alert('Fonctionnalité à venir') },
              { icon: 'info', text: 'Signaler un bug', action: () => alert('Fonctionnalité à venir') }
            ].map((contact, idx) => (
              <button 
                key={idx}
                onClick={contact.action}
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                <Icon name={contact.icon} size={24} />
                <span className="text-sm sm:text-base">{contact.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-center">
          <p className="text-sm sm:text-base text-gray-600 font-medium mb-2">
            © 2025 PrepQcm - Tous droits réservés
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm sm:text-base text-gray-500">
            <span>Fait avec</span>
            <span className="text-red-500 text-xl">❤️</span>
            <span>pour les étudiants</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
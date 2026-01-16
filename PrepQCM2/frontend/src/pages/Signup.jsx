import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthAPI, Storage } from '../services/api';

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const [focusedField, setFocusedField] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== passwordConfirm) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      await AuthAPI.register(username.trim(), email.trim(), password);
      setSuccess('Compte créé avec succès ! Connexion en cours...');
      
      setTimeout(async () => {
        try {
          const userData = await AuthAPI.login(email.trim(), password);
          Storage.setCurrentUser(userData);
          navigate('/dashboard');
        } catch (loginError) {
          setError('Compte créé ! Veuillez vous connecter.');
          setTimeout(() => navigate('/'), 2000);
        }
      }, 1000);
    } catch (err) {
      setError(err.message || 'Erreur lors de la création du compte');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    if (password.length === 0) return { strength: 0, label: '', color: '' };
    if (password.length < 6) return { strength: 33, label: 'Faible', color: 'bg-red-500' };
    if (password.length < 10) return { strength: 66, label: 'Moyen', color: 'bg-yellow-500' };
    return { strength: 100, label: 'Fort', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">
          
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-98">
            
            {/* Header avec logo */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-10 text-center relative">
              <div className="absolute inset-0 bg-black opacity-5"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl mb-4 shadow-lg">
                  <img 
                    src="/logo.png" 
                    alt="PrepQcm" 
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Créer un compte
                </h1>
                <p className="text-indigo-100 text-sm">
                  Rejoignez PrepQcm et commencez à réviser efficacement
                </p>
              </div>
            </div>

            {/* Form content */}
            <div className="px-8 py-8">
              
              {/* Messages */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg animate-shake">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              )}
              
              {success && (
                <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm text-green-700 font-medium">{success}</p>
                  </div>
                </div>
              )}

              {/* Form */}
              <div onSubmit={handleSubmit} className="space-y-5">
                
                {/* Username */}
                <div>
                  <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom d'utilisateur
                  </label>
                  <div className="relative">
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onFocus={() => setFocusedField('username')}
                      onBlur={() => setFocusedField('')}
                      placeholder="Entrez votre nom d'utilisateur"
                      minLength={3}
                      required
                      disabled={loading}
                      className={`w-full pl-11 pr-4 py-3.5 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                        focusedField === 'username' 
                          ? 'border-indigo-500 bg-white shadow-lg shadow-indigo-100' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <svg className={`w-5 h-5 transition-colors ${focusedField === 'username' ? 'text-indigo-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs text-gray-500 ml-1">Minimum 3 caractères</p>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse email
                  </label>
                  <div className="relative">
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField('')}
                      placeholder="exemple@email.com"
                      required
                      disabled={loading}
                      className={`w-full pl-11 pr-4 py-3.5 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                        focusedField === 'email' 
                          ? 'border-indigo-500 bg-white shadow-lg shadow-indigo-100' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <svg className={`w-5 h-5 transition-colors ${focusedField === 'email' ? 'text-indigo-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField('')}
                      placeholder="••••••••••"
                      minLength={6}
                      required
                      disabled={loading}
                      className={`w-full pl-11 pr-4 py-3.5 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                        focusedField === 'password' 
                          ? 'border-indigo-500 bg-white shadow-lg shadow-indigo-100' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <svg className={`w-5 h-5 transition-colors ${focusedField === 'password' ? 'text-indigo-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Password strength indicator */}
                  {password.length > 0 && (
                    <div className="mt-2">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${passwordStrength.color} transition-all duration-300`}
                            style={{ width: `${passwordStrength.strength}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600">{passwordStrength.label}</span>
                      </div>
                      <p className="text-xs text-gray-500 ml-1">Minimum 6 caractères recommandés</p>
                    </div>
                  )}
                </div>

                {/* Password confirm */}
                <div>
                  <label htmlFor="passwordConfirm" className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <input
                      id="passwordConfirm"
                      type="password"
                      value={passwordConfirm}
                      onChange={(e) => setPasswordConfirm(e.target.value)}
                      onFocus={() => setFocusedField('passwordConfirm')}
                      onBlur={() => setFocusedField('')}
                      placeholder="••••••••••"
                      minLength={6}
                      required
                      disabled={loading}
                      className={`w-full pl-11 pr-4 py-3.5 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                        focusedField === 'passwordConfirm' 
                          ? 'border-indigo-500 bg-white shadow-lg shadow-indigo-100' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <svg className={`w-5 h-5 transition-colors ${focusedField === 'passwordConfirm' ? 'text-indigo-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    {passwordConfirm.length > 0 && (
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        {password === passwordConfirm ? (
                          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Création en cours...
                    </span>
                  ) : (
                    'Créer mon compte'
                  )}
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 text-sm text-gray-500 bg-white">Déjà membre ?</span>
                </div>
              </div>

              {/* Login link */}
              <div className="text-center">
                <button
                  onClick={() => navigate('/')}
                  className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors group"
                >
                  Se connecter
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100">
              <p className="text-xs text-gray-500">
                © 2025 PrepQcm. Tous droits réservés.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Signup;
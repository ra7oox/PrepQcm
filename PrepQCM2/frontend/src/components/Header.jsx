import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { Storage } from '../services/api';

const Header = ({ activeTab, onTabChange }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = Storage.getCurrentUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'accueil', icon: 'home', label: 'Accueil', path: '/dashboard' },
    { id: 'matieres', icon: 'book', label: 'Matières', path: '/subjects' },
    { id: 'statistiques', icon: 'chart', label: 'Statistiques', path: '/statistics' },
    { id: 'apropos', icon: 'info', label: 'À propos', path: '/about' }
  ];

  const handleTabClick = (tab) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/dashboard' && onTabChange && (tab.id === 'accueil' || tab.id === 'apropos')) {
      onTabChange(tab.id);
    } else {
      navigate(tab.path);
    }
  };

  const handleProfileClick = () => {
    setMobileMenuOpen(false);
    navigate('/profile');
  };

  const getActiveTab = () => {
    if (activeTab) return activeTab;
    
    const pathToTab = {
      '/dashboard': 'accueil',
      '/subjects': 'matieres',
      '/statistics': 'statistiques',
      '/about': 'apropos',
      '/profile': 'profile'
    };
    
    return pathToTab[location.pathname] || 'accueil';
  };

  const currentActiveTab = getActiveTab();

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate('/dashboard')}
          >
            {/* Essayez d'abord de charger l'image, sinon utilisez le logo par défaut */}
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
              <img 
                src="/logo.png" 
                alt="PrepQcm Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="text-2xl font-bold text-white hidden">P</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              PrepQcm
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentActiveTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-indigo-50'
                }`}
              >
                <Icon name={tab.icon} size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Desktop User Profile */}
          <button 
            onClick={handleProfileClick}
            className="hidden md:flex items-center space-x-3 px-4 py-2 rounded-full hover:bg-indigo-50 transition-colors"
          >
            <Icon name="user" size={24} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
            {/* Mobile User Profile */}
            <div 
              onClick={handleProfileClick}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer mt-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                {currentUser?.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <span className="font-semibold text-gray-700">
                {currentUser?.username || 'Utilisateur'}
              </span>
            </div>

            {/* Mobile Navigation */}
            <nav className="mt-3 space-y-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    currentActiveTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-indigo-50'
                  }`}
                >
                  <Icon name={tab.icon} size={20} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
// auth.js - Gestion de l'authentification
// Note: API_BASE_URL est défini dans api.js

// Fonction Sign Up
async function handleSignup(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('✅ Compte créé avec succès!');
            // Sauvegarder l'utilisateur
            localStorage.setItem('currentUser', JSON.stringify(data.data));
            // Rediriger vers dashboard
            window.location.href = 'dashboard.html';
        } else {
            alert('❌ ' + data.error);
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('❌ Erreur de connexion au serveur');
    }
}

// Fonction Login
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('✅ Connexion réussie!');
            // Sauvegarder l'utilisateur
            localStorage.setItem('currentUser', JSON.stringify(data.data));
            // Rediriger vers dashboard
            window.location.href = 'dashboard.html';
        } else {
            alert('❌ ' + data.error);
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('❌ Erreur de connexion au serveur');
    }
}

// Fonction Logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    sessionStorage.clear();
    window.location.replace('landing.html');
}

// Vérifier si l'utilisateur est connecté (strict - redirige si non connecté)
function checkAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.replace('login.html');
        return null;
    }
    return user;
}

// Récupérer l'utilisateur actuel
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}
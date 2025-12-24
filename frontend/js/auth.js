// ============================================
// AUTHENTICATION MANAGEMENT
// ============================================

const API_URL = 'http://localhost:3000/api';

let authToken = localStorage.getItem('authToken') || '';
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

// Get DOM elements
const loginPage = document.getElementById('loginPage');
const adminDashboard = document.getElementById('adminDashboard');
const managerDashboard = document.getElementById('managerDashboard');
const loginForm = document.getElementById('loginForm');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    if (authToken && currentUser) {
        showDashboard();
    } else {
        showLoginPage();
    }

    // Setup event listeners
    setupEventListeners();
});

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Login form
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Logout buttons
    const logoutBtnAdmin = document.getElementById('logoutBtnAdmin');
    const logoutBtnManager = document.getElementById('logoutBtnManager');

    if (logoutBtnAdmin) {
        logoutBtnAdmin.addEventListener('click', handleLogout);
    }
    if (logoutBtnManager) {
        logoutBtnManager.addEventListener('click', handleLogout);
    }

    // Navigation buttons for dashboards
    setupDashboardNavigation('adminDashboard');
    setupDashboardNavigation('managerDashboard');
}

/**
 * Setup dashboard section navigation
 */
function setupDashboardNavigation(dashboardId) {
    const dashboard = document.getElementById(dashboardId);
    if (!dashboard) return;

    const navButtons = dashboard.querySelectorAll('.nav-btn');
    const sections = dashboard.querySelectorAll('.dashboard-section');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

/**
 * Handle login form submission
 */
async function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    const successDiv = document.getElementById('loginSuccess');

    // Reset messages
    errorDiv.classList.remove('show');
    successDiv.classList.remove('show');

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.token && data.user) {
            // Save auth data
            authToken = data.token;
            currentUser = data.user;

            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));

            // Show success message
            successDiv.textContent = '✅ Connexion réussie!';
            successDiv.classList.add('show');

            // Redirect after 1 second
            setTimeout(() => {
                showDashboard();
            }, 1000);
        } else {
            showError(errorDiv, data.message || 'Identifiants invalides');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError(errorDiv, 'Erreur de connexion au serveur');
    }
}

/**
 * Handle logout
 */
function handleLogout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        authToken = '';
        currentUser = null;

        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');

        showLoginPage();
    }
}

/**
 * Show login page
 */
function showLoginPage() {
    loginPage.classList.remove('hidden');
    adminDashboard.classList.add('hidden');
    managerDashboard.classList.add('hidden');

    // Clear form
    if (loginForm) {
        loginForm.reset();
    }
}

/**
 * Show appropriate dashboard based on user role
 */
function showDashboard() {
    loginPage.classList.add('hidden');

    if (currentUser.role === 'admin') {
        adminDashboard.classList.remove('hidden');
        managerDashboard.classList.add('hidden');
        // Différer l'appel pour assurer que les DOM sont prêts
        setTimeout(() => {
            if (typeof loadAdminDashboard === 'function') {
                loadAdminDashboard();
            }
        }, 100);
    } else if (currentUser.role === 'employee' || currentUser.role === 'gerant') {
        adminDashboard.classList.add('hidden');
        managerDashboard.classList.remove('hidden');
        // Différer l'appel pour assurer que les DOM sont prêts
        setTimeout(() => {
            if (typeof loadManagerDashboard === 'function') {
                loadManagerDashboard();
            }
        }, 100);
    }
}

/**
 * Show error message
 */
function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

/**
 * Get Authorization header
 */
function getAuthHeader() {
    return {
        'Authorization': `Bearer ${authToken}`
    };
}

/**
 * API call with authentication
 */
async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
        }
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const data = await response.json();

        if (response.status === 401) {
            // Token expired or invalid
            handleLogout();
            return null;
        }

        return {
            ok: response.ok,
            status: response.status,
            data: data
        };
    } catch (error) {
        console.error('API Error:', error);
        return {
            ok: false,
            status: 500,
            data: { error: 'Erreur réseau' }
        };
    }
}

/**
 * Show notification
 */
function showNotification(message, type = 'success') {
    // Create notification element
    const notif = document.createElement('div');
    notif.className = `notification notification-${type}`;
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    notif.textContent = message;

    document.body.appendChild(notif);

    // Remove after 3 seconds
    setTimeout(() => {
        notif.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

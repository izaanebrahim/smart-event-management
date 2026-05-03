// ============================================
// Auth Helper — Shared across all frontend pages
// Handles token storage, navbar updates, API calls
// ============================================

const API_BASE = '';  // Same origin

// ---- Token Management ----
function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
}

function saveAuth(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
}

function isLoggedIn() {
    return !!getToken();
}

// ---- Navbar Update ----
function updateNavbar() {
    const user = getUser();
    const authDiv = document.getElementById('nav-auth');
    const userDiv = document.getElementById('nav-user');
    const dashLink = document.getElementById('nav-dashboard-link');

    if (user) {
        authDiv?.classList.add('hidden');
        userDiv?.classList.remove('hidden');
        dashLink?.classList.remove('hidden');
        const nameEl = document.getElementById('nav-user-name');
        if (nameEl) nameEl.textContent = `👋 ${user.name}`;
    } else {
        authDiv?.classList.remove('hidden');
        userDiv?.classList.add('hidden');
        dashLink?.classList.add('hidden');
    }
}

// ---- API Helper ----
async function apiFetch(url, options = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(API_BASE + url, { ...options, headers });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
    }
    return data;
}

// ---- Toast Notification ----
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    // Remove after animation
    setTimeout(() => toast.remove(), 3500);
}

// ---- Format Date ----
function formatDate(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
}

// ---- Generate Star HTML ----
function starsHtml(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += i <= rating ? '⭐' : '☆';
    }
    return `<span class="star-display">${html}</span>`;
}

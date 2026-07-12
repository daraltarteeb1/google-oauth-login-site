/**
 * Authentication logic for Google OAuth login
 * Uses Google Identity Services (GIS) API
 */

const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';

// Parse JWT from Google credential response
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error('Failed to parse JWT:', e);
        return null;
    }
}

// Handle Google Sign-In credential response
function handleCredentialResponse(response) {
    const data = parseJwt(response.credential);
    if (data) {
        // Store user info in localStorage
        localStorage.setItem('googleUser', JSON.stringify({
            name: data.name,
            email: data.email,
            picture: data.picture,
            sub: data.sub,
            credential: response.credential
        }));
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    }
}

// Check authentication status
function checkAuth() {
    const urlParams = new URLSearchParams(window.location.search);
    const isGuest = urlParams.get('guest') === 'true';
    const userData = localStorage.getItem('googleUser');

    const userNameEl = document.getElementById('userName');
    const userAvatarEl = document.getElementById('userAvatar');
    const logoutBtn = document.getElementById('logoutBtn');
    const welcomeTitle = document.getElementById('welcomeTitle');
    const welcomeMessage = document.getElementById('welcomeMessage');

    if (isGuest) {
        if (userNameEl) userNameEl.textContent = 'Guest';
        if (welcomeTitle) welcomeTitle.textContent = 'Welcome, Guest!';
        if (welcomeMessage) welcomeMessage.textContent = 'You are browsing as a guest. Sign in for full access.';
        return;
    }

    if (userData) {
        const user = JSON.parse(userData);
        if (userNameEl) userNameEl.textContent = user.name || user.email;
        if (userAvatarEl) {
            userAvatarEl.src = user.picture || '';
            userAvatarEl.style.display = 'inline-block';
        }
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (welcomeTitle) welcomeTitle.textContent = `Welcome, ${user.name || 'User'}!`;
        if (welcomeMessage) welcomeMessage.textContent = `Signed in as ${user.email}`;
    } else {
        // Not logged in and not guest — redirect to login
        if (!isGuest && window.location.pathname.includes('dashboard')) {
            window.location.href = 'index.html';
        }
    }
}

// Sign out
function logout() {
    // Clear stored user data
    localStorage.removeItem('googleUser');

    // Revoke Google session if possible
    if (window.google && google.accounts && google.accounts.id) {
        const userData = localStorage.getItem('googleUser');
        if (userData) {
            const user = JSON.parse(userData);
            google.accounts.id.revoke(user.sub, () => {
                console.log('Google session revoked');
            });
        }
    }

    // Redirect to login page
    window.location.href = 'index.html';
}

// Auto-check auth on dashboard page
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('welcomeTitle')) {
            checkAuth();
        }
    });
} else if (document.getElementById('welcomeTitle')) {
    checkAuth();
}

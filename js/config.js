/**
 * API Configuration
 * Central configuration for backend API endpoints
 */

// Base URL for API (update this to match your server)
const API_BASE_URL = 'http://localhost/clinic-management-system/backend/api';

// API Endpoints
const API_ENDPOINTS = {
    auth: {
        login: `${API_BASE_URL}/auth/login.php`,
        logout: `${API_BASE_URL}/auth/logout.php`
    },
    patients: {
        create: `${API_BASE_URL}/patients/create.php`,
        read: `${API_BASE_URL}/patients/read.php`,
        update: `${API_BASE_URL}/patients/update.php`,
        delete: `${API_BASE_URL}/patients/delete.php`
    },
    appointments: {
        create: `${API_BASE_URL}/appointments/create.php`,
        read: `${API_BASE_URL}/appointments/read.php`,
        update: `${API_BASE_URL}/appointments/update.php`,
        delete: `${API_BASE_URL}/appointments/delete.php`
    },
    billing: {
        create: `${API_BASE_URL}/billing/create.php`,
        read: `${API_BASE_URL}/billing/read.php`
    }
};

// Get authentication token from session storage
function getAuthToken() {
    return sessionStorage.getItem('authToken');
}

// Set authentication token in session storage
function setAuthToken(token) {
    sessionStorage.setItem('authToken', token);
}

// Remove authentication token
function removeAuthToken() {
    sessionStorage.removeItem('authToken');
}

/**
 * Make an authenticated API request
 * @param {string} url - API endpoint URL
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {object} data - Request body data (optional)
 * @returns {Promise} - Response data
 */
async function apiRequest(url, method = 'GET', data = null) {
    const token = getAuthToken();
    
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    // Add authorization header if token exists
    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    // Add body for POST, PUT, DELETE requests
    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'API request failed');
        }

        return result;
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
}

/**
 * Build URL with query parameters
 * @param {string} baseUrl - Base URL
 * @param {object} params - Query parameters
 * @returns {string} - URL with query string
 */
function buildUrl(baseUrl, params = {}) {
    const url = new URL(baseUrl);
    Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
            url.searchParams.append(key, params[key]);
        }
    });
    return url.toString();
}

// Export for use in other modules
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {
        API_BASE_URL,
        API_ENDPOINTS,
        getAuthToken,
        setAuthToken,
        removeAuthToken,
        apiRequest,
        buildUrl
    };
}

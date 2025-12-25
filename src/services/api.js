const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Helper function to get auth token
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Helper function for API requests
const apiRequest = async (endpoint, options = {}) => {
    const token = getAuthToken();
    const headers = {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Request failed' }));
            throw new Error(error.error || 'Request failed');
        }

        return response.json();
    } catch (error) {
        // Handle network errors
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            throw new Error('Cannot connect to server. Please make sure the backend server is running on http://localhost:3001');
        }
        throw error;
    }
};

// Auth API
export const authAPI = {
    register: (data) => apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    login: (data) => apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    getCurrentUser: () => apiRequest('/auth/me'),
};

// Products API
export const productsAPI = {
    getAll: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/products${queryString ? `?${queryString}` : ''}`);
    },
    getById: (id) => apiRequest(`/products/${id}`),
    create: (data) => apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/products/${id}`, {
        method: 'DELETE',
    }),
};

// Cart API
export const cartAPI = {
    getAll: () => apiRequest('/cart'),
    add: (data) => apiRequest('/cart', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/cart/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    remove: (id) => apiRequest(`/cart/${id}`, {
        method: 'DELETE',
    }),
    clear: () => apiRequest('/cart', {
        method: 'DELETE',
    }),
};

// Wishlist API
export const wishlistAPI = {
    getAll: () => apiRequest('/wishlist'),
    add: (data) => apiRequest('/wishlist', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    remove: (productId) => apiRequest(`/wishlist/${productId}`, {
        method: 'DELETE',
    }),
};

// Orders API
export const ordersAPI = {
    getAll: () => apiRequest('/orders'),
    getById: (id) => apiRequest(`/orders/${id}`),
    create: (data) => apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
};

// Reviews API
export const reviewsAPI = {
    getByProduct: (productId) => apiRequest(`/products/${productId}/reviews`),
    add: (productId, data) => apiRequest(`/products/${productId}/reviews`, {
        method: 'POST',
        body: JSON.stringify(data),
    }),
};


// src/services/api.js
import API_CONFIG, { getApiUrl, DEFAULT_HEADERS } from '../config/api';

// Create a class for API service
class ApiService {
  constructor() {
    this.baseUrl = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
    this.token = null;
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
  }

  // Clear token
  clearToken() {
    this.token = null;
  }

  // Create headers with auth token if available
  getHeaders(customHeaders = {}) {
    const headers = {
      ...DEFAULT_HEADERS,
      ...customHeaders
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Handle API response
  async handleResponse(response) {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        message: 'An error occurred'
      }));
      
      throw {
        status: response.status,
        data: errorData,
        message: errorData.message || `HTTP error! status: ${response.status}`
      };
    }

    return response.json();
  }

  // Request wrapper with timeout
  async request(endpoint, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const url = endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;
      
      const response = await fetch(url, {
        ...options,
        headers: this.getHeaders(options.headers),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      return await this.handleResponse(response);
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        throw {
          status: 408,
          message: 'Request timeout'
        };
      }

      throw error;
    }
  }

  // HTTP methods
  get(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'GET'
    });
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'DELETE'
    });
  }
}

// Create singleton instance
export const api = new ApiService();

// Auth service functions
export const authService = {
  register: async (userData) => {
    return api.post('auth/register', userData);
  },

  login: async (credentials) => {
    const response = await api.post('auth/login', credentials);
    if (response.token) {
      api.setToken(response.token);
      // Store token in AsyncStorage
      await AsyncStorage.setItem('token', response.token);
    }
    return response;
  },

  logout: async () => {
    await AsyncStorage.removeItem('token');
    api.clearToken();
  },

  verifyPhone: async (code) => {
    return api.post('/auth/verify-phone', { code });
  },

  resendVerification: async () => {
    return api.post('/auth/resend-verification');
  },

  getCurrentUser: async () => {
    return api.get('/auth/me');
  }
};
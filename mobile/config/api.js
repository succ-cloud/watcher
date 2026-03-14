// src/config/api.js (in your React Native project)
const API_CONFIG = {
    // Development
    DEVELOPMENT: {
      BASE_URL: 'http://localhost:5000/api/',
      TIMEOUT: 10000
    },
    
    // Production
    PRODUCTION: {
      BASE_URL: 'https://your-production-api.com/api',
      TIMEOUT: 15000
    }
  };
  
  // Determine current environment
  const getCurrentEnv = () => {
    // You can use different methods to determine environment
    // For React Native, you might use __DEV__ or a custom env variable
    return __DEV__ ? 'DEVELOPMENT' : 'PRODUCTION';
  };
  
  // Get current config
  const currentEnv = getCurrentEnv();
  const config = API_CONFIG[currentEnv];
  
  // Helper function to get full API URL
  export const getApiUrl = (endpoint) => {
    return `${config.BASE_URL}${endpoint}`;
  };
  
  // API endpoints
  export const API_ENDPOINTS = {
    AUTH: {
      REGISTER: '/api/auth/register',
      LOGIN: '/auth/login',
      VERIFY_PHONE: '/auth/verify-phone',
      RESEND_VERIFICATION: '/auth/resend-verification',
      GET_ME: '/auth/me'
    },
    PAYMENT_LINKS: {
      CREATE: '/payment-links',
      LIST: '/payment-links',
      GET_ONE: '/payment-links/:id',
      UPDATE: '/payment-links/:id',
      DELETE: '/payment-links/:id'
    },
    TRANSACTIONS: {
      LIST: '/transactions',
      GET_ONE: '/transactions/:id'
    },
    SUBSCRIPTION: {
      PLANS: '/subscription/plans',
      SUBSCRIBE: '/subscription/subscribe',
      CANCEL: '/subscription/cancel'
    }
  };
  
  // Default headers
  export const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };
  
  export default {
    ...config,
    ENDPOINTS: API_ENDPOINTS,
    getApiUrl,
    DEFAULT_HEADERS
  };
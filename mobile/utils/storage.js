// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  // Save data
  setItem: async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage setItem error:', error);
      return false;
    }
  },

  // Get data
  getItem: async (key) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  },

  // Remove data
  removeItem: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage removeItem error:', error);
      return false;
    }
  },

  // Clear all data
  clear: async () => {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  },

  // Save user session
  saveUserSession: async (token, userData) => {
    await storage.setItem('token', token);
    await storage.setItem('user', userData);
  },

  // Get user session
  getUserSession: async () => {
    const token = await storage.getItem('token');
    const user = await storage.getItem('user');
    return { token, user };
  },

  // Clear user session
  clearUserSession: async () => {
    await storage.removeItem('token');
    await storage.removeItem('user');
  }
};
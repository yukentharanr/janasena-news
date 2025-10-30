import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const KEYS = {
  TOKEN: 'token',
  ADMIN: 'admin',
  USER_PREFERENCES: 'userPreferences',
};

// Token management
export const saveToken = async (token) => {
  try {
    await AsyncStorage.setItem(KEYS.TOKEN, token);
    return true;
  } catch (error) {
    console.error('Error saving token:', error);
    return false;
  }
};

export const getToken = async () => {
  try {
    return await AsyncStorage.getItem(KEYS.TOKEN);
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem(KEYS.TOKEN);
    return true;
  } catch (error) {
    console.error('Error removing token:', error);
    return false;
  }
};

// Admin data management
export const saveAdmin = async (admin) => {
  try {
    await AsyncStorage.setItem(KEYS.ADMIN, JSON.stringify(admin));
    return true;
  } catch (error) {
    console.error('Error saving admin:', error);
    return false;
  }
};

export const getAdmin = async () => {
  try {
    const admin = await AsyncStorage.getItem(KEYS.ADMIN);
    return admin ? JSON.parse(admin) : null;
  } catch (error) {
    console.error('Error getting admin:', error);
    return null;
  }
};

export const removeAdmin = async () => {
  try {
    await AsyncStorage.removeItem(KEYS.ADMIN);
    return true;
  } catch (error) {
    console.error('Error removing admin:', error);
    return false;
  }
};

// Clear all storage
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

export default {
  saveToken,
  getToken,
  removeToken,
  saveAdmin,
  getAdmin,
  removeAdmin,
  clearStorage,
};

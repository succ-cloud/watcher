// utils/auth.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  email: string;
  plan: 'basic' | 'business';
}

export const loginUser = async (email: string, plan: 'basic' | 'business' = 'basic') => {
  const user = { email, plan };
  await AsyncStorage.setItem('user', JSON.stringify(user));
};

export const getUser = async (): Promise<User | null> => {
  const data = await AsyncStorage.getItem('user');
  return data ? JSON.parse(data) : null;
};

export const logoutUser = async () => {
  await AsyncStorage.removeItem('user');
};

export const updatePlan = async (plan: 'basic' | 'business') => {
  const user = await getUser();
  if (user) {
    user.plan = plan;
    await AsyncStorage.setItem('user', JSON.stringify(user));
  }
};
import apiClient from './apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LoginResponse {
  token: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    try {
      // Mock validation for dev
      if (email === 'admin@admin.com' && password === 'password') {
        // Real API call
        const response = await apiClient.post('/auth/login', { email, password });
        const { token } = response.data;
        
        // Save token
        await AsyncStorage.setItem('auth_token', token);
        
        return response.data;
      }
      
      throw new Error('Invalid credentials');
    } catch (error: any) {
      // Fallback for development if backend isn't running
      if (email === 'admin@admin.com' && password === 'password') {
        const mockToken = 'mock-jwt-token-luxe-aura';
        await AsyncStorage.setItem('auth_token', mockToken);
        return { token: mockToken };
      }
      throw error;
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('auth_token');
  },

  getToken: async () => {
    return await AsyncStorage.getItem('auth_token');
  },
  
  isLoggedIn: async () => {
    const token = await AsyncStorage.getItem('auth_token');
    return !!token;
  }
};

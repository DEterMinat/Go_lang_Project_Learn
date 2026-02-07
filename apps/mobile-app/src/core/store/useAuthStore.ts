import { create } from 'zustand';
import { authService } from '../services/authService';

interface AuthState {
  user: any | null;
  token: string | null;
  isLoading: boolean;
  isLoggedIn: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isLoggedIn: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { token } = await authService.login(email, password);
      set({ 
        token, 
        isLoggedIn: true, 
        isLoading: false,
        user: { email, name: 'Admin User' } // Mock user data from token later
      });
    } catch (error: any) {
      set({ 
        error: error.message || 'Login failed', 
        isLoading: false, 
        isLoggedIn: false 
      });
      throw error;
    }
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, token: null, isLoggedIn: false });
  },

  checkAuth: async () => {
    const token = await authService.getToken();
    if (token) {
      set({ 
        token, 
        isLoggedIn: true,
        user: { email: 'admin@admin.com', name: 'Admin User' } 
      });
    }
  }
}));

import { create } from 'zustand';
import axios from 'axios';
import { toast } from 'sonner';

axios.defaults.withCredentials = true;

const VITE_SERVER_URL = import.meta.env.VITE_SERVER_URL;

export const useAuthStore = create((set) => ({
  authUser: null,
  isCheckingAuth: true,
  isLoggingIn: false,
  isSigningUp: false,
  setAuthUser: (user) => set({ authUser: user }),

  checkAuth: async () => {
    try {
      const res = await axios.get(`${VITE_SERVER_URL}/auth/check`);
      set({ authUser: res.data.user });
    } catch (error) {
      console.log("Error in checkAuth", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (credentials) => {
    set({ isLoggingIn: true });
    try {
      const res = await axios.post(`${VITE_SERVER_URL}/auth/login`, credentials);
      set({ authUser: res.data.user });
      toast.success('Login Successful');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  signup: async (userData) => {
    set({ isSigningUp: true });
    try {
      const res = await axios.post(`${VITE_SERVER_URL}/auth/signup`, userData);
      set({ authUser: res.data.user });
      toast.success('Signup Successful');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
      return false;
    } finally {
      set({ isSigningUp: false });
    }
  },

  logout: async () => {
    try {
      await axios.post(`${VITE_SERVER_URL}/auth/logout`);
      set({ authUser: null });
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to logout");
    }
  }
}));

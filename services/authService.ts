
import { User, Role } from '../types';
import { users } from './mockData';

// SIMULATING a backend service for authentication

export const authService = {
  login: async (role: Role): Promise<User> => {
    console.log(`Simulating login for role: ${role}`);
    await new Promise(res => setTimeout(res, 500));
    
    const user = users.find(u => u.role === role);
    if (user) {
      localStorage.setItem('vichaar_user', JSON.stringify(user));
      return user;
    }
    throw new Error('User for selected role not found');
  },

  logout: async (): Promise<void> => {
    console.log('Simulating logout');
    await new Promise(res => setTimeout(res, 200));
    localStorage.removeItem('vichaar_user');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('vichaar_user');
    if (userStr) {
      return JSON.parse(userStr) as User;
    }
    return null;
  }
};

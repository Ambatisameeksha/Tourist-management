import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../types';

// Mock user data - in a real app, this would connect to a backend API
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  }
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Simulate API call
        return new Promise<void>((resolve, reject) => {
          setTimeout(() => {
            const user = mockUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
              const { password, ...userWithoutPassword } = user;
              set({ 
                user: userWithoutPassword as User, 
                isAuthenticated: true 
              });
              resolve();
            } else {
              reject(new Error('Invalid credentials'));
            }
          }, 500);
        });
      },
      
      signup: async (name: string, email: string, password: string) => {
        // Simulate API call
        return new Promise<void>((resolve, reject) => {
          setTimeout(() => {
            const existingUser = mockUsers.find(u => u.email === email);
            
            if (existingUser) {
              reject(new Error('User already exists'));
              return;
            }
            
            const newUser = {
              id: String(mockUsers.length + 1),
              name,
              email,
              password
            };
            
            mockUsers.push(newUser);
            
            const { password: _, ...userWithoutPassword } = newUser;
            set({ 
              user: userWithoutPassword as User, 
              isAuthenticated: true 
            });
            resolve();
          }, 500);
        });
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);
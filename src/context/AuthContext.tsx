import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { ApiService } from '../services/apiService';
import { INITIAL_DEMO_USERS } from '../data/seedData';

interface AuthContextType {
  currentUser: User;
  activeRole: UserRole;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  hasPermission: (requiredRole: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem('16raj_auth_user');
      if (!saved || saved === 'null' || saved === 'undefined') return INITIAL_DEMO_USERS[0];
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== 'object' || !parsed.role) return INITIAL_DEMO_USERS[0];
      return parsed;
    } catch (e) {
      return INITIAL_DEMO_USERS[0];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('16raj_auth_user', JSON.stringify(currentUser));
    } catch (e) {
      console.error('Failed to save auth state:', e);
    }
  }, [currentUser]);

  const activeRole = currentUser.role || 'PUBLIC';
  const isAuthenticated = Boolean(currentUser && currentUser.role && currentUser.role !== 'PUBLIC');

  const login = async (email: string, password?: string): Promise<boolean> => {
    if (password) {
      try {
        const result = await ApiService.login(email, password);
        setCurrentUser(result.user);
        return true;
      } catch (err) {
        throw err;
      }
    }

    // Fallback switch for quick local role testing
    const matched = INITIAL_DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (matched) {
      setCurrentUser(matched);
      return true;
    }
    return false;
  };

  const logout = () => {
    ApiService.clearToken();
    setCurrentUser(INITIAL_DEMO_USERS[3]); // Reset to Public
  };

  const switchRole = (role: UserRole) => {
    const matched = INITIAL_DEMO_USERS.find(u => u.role === role) || {
      id: `usr-switch-${Date.now()}`,
      email: `${role.toLowerCase()}@16rajncc.inst`,
      name: `${role} User`,
      role
    };
    setCurrentUser(matched);
  };

  const hasPermission = (requiredRole: UserRole): boolean => {
    const roleHierarchy: Record<UserRole, number> = {
      'PUBLIC': 0,
      'CADET': 1,
      'INSTRUCTOR': 2,
      'ADMIN': 3
    };
    return (roleHierarchy[activeRole] ?? 0) >= (roleHierarchy[requiredRole] ?? 0);
  };

  return (
    <AuthContext.Provider value={{ currentUser, activeRole, isAuthenticated, login, logout, switchRole, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../data/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => api.getSession());
  const [ready, setReady] = useState(true);

  useEffect(() => {
    setReady(true);
  }, []);

  async function login(email, password) {
    const session = await api.login(email, password);
    setUser(session);
    return session;
  }

  async function signup(name, email, password) {
    const session = await api.signup(name, email, password);
    setUser(session);
    return session;
  }

  function logout() {
    api.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

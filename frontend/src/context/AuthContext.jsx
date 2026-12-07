import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const [checking, setChecking] = useState(!!api.getToken());

  useEffect(() => {
    if (!api.getToken()) return;
    api.getMe()
      .then(({ user }) => saveUser(user))
      .catch(() => logout())
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    const onLogout = () => logout();
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  function saveUser(u) {
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  }

  async function login(email, password) {
    const { token, user } = await api.login(email, password);
    api.setToken(token);
    saveUser(user);
    return user;
  }

  function logout() {
    api.clearToken();
    localStorage.removeItem('user');
    setUser(null);
  }

  const value = { user, isAdmin: user?.role === 'admin', checking, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

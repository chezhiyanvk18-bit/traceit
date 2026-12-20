import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const USERS = 'traceit_users';
const SESSION = 'traceit_session';

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const publicUser = ({ password, ...rest }) => rest;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION, null));

  const startSession = (u) => {
    const safe = publicUser(u);
    write(SESSION, safe);
    setUser(safe);
  };

  const register = async ({ name, email, password }) => {
    await wait(400);
    const users = read(USERS, []);
    const clean = email.trim().toLowerCase();
    if (users.some((u) => u.email === clean)) throw new Error('That email is already registered.');
    const created = { id: `u-${Date.now()}`, name: name.trim(), email: clean, password, phone: '', bio: '' };
    write(USERS, [...users, created]);
    startSession(created);
  };

  const login = async ({ email, password }) => {
    await wait(400);
    const found = read(USERS, []).find((u) => u.email === email.trim().toLowerCase());
    if (!found || found.password !== password) throw new Error('Email or password is incorrect.');
    startSession(found);
  };

  const logout = () => {
    localStorage.removeItem(SESSION);
    setUser(null);
  };

  const updateProfile = (changes) => {
    const users = read(USERS, []).map((u) => (u.id === user.id ? { ...u, ...changes } : u));
    write(USERS, users);
    startSession(users.find((u) => u.id === user.id));
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

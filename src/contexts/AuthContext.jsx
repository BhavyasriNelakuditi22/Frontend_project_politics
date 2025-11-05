import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const defaultUsers = [
  { id: 'u_admin', name: 'Admin User', role: 'admin' },
  { id: 'u_politician', name: 'Senator Jane', role: 'politician' },
  { id: 'u_moderator', name: 'Mod Mike', role: 'moderator' },
  { id: 'u_citizen', name: 'Citizen Joe', role: 'citizen' },
];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('politics_users');
    if (!raw) return defaultUsers;
    return JSON.parse(raw);
  } catch (e) {
    return defaultUsers;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadFromStorage());
  // Start signed-out by default; login flow will set current user
  const [currentUserId, setCurrentUserId] = useState(() => null);

  useEffect(() => {
    localStorage.setItem('politics_users', JSON.stringify(users));
  }, [users]);

  const loginAs = (id) => setCurrentUserId(id);

  const addUser = (user) => setUsers((s) => [...s, user]);

  const updateUserRole = (id, role) =>
    setUsers((s) => s.map((u) => (u.id === id ? { ...u, role } : u)));

  const value = {
    users,
    // currentUser is null when not signed in
    currentUser: users.find((u) => u.id === currentUserId) || null,
    loginAs,
    addUser,
    updateUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

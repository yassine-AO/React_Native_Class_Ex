import React, { createContext, useContext, useMemo, useState } from 'react';

/**
 * TP5: Global AuthContext managing simple credential-based authentication
 * for the drawer navigator example.
 */
const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});

const MOCK_USER = {
  username: 'student',
  password: 'password123',
  displayName: 'TP5 Student',
  email: 'student@example.com',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === MOCK_USER.username && password === MOCK_USER.password) {
      setUser({ displayName: MOCK_USER.displayName, email: MOCK_USER.email });
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

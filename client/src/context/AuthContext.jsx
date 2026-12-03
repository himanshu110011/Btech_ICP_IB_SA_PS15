import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './auth-context';
import { apiRequest } from '@/lib/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const refreshUser = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiRequest('/auth/me');
      setUser(data.user);
      setAuthError(null);
      return data.user;
    } catch (error) {
      if (error.status === 401) {
        setUser(null);
        setAuthError(null);
        return null;
      }
      setUser(null);
      setAuthError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser().catch((error) => setAuthError(error));
  }, [refreshUser]);

  const login = useCallback(async (credentials) => {
    const data = await apiRequest('/auth/login', { method: 'POST', body: credentials });
    setUser(data.user);
    setAuthError(null);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    await apiRequest('/auth/logout', { method: 'POST' });
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, authError, login, logout, refreshUser }), [
    user,
    loading,
    authError,
    login,
    logout,
    refreshUser,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

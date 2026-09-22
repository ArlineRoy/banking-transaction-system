import { createContext, useContext, useState, useEffect } from 'react';
import apiClient, { setAccessToken as setClientToken, clearAccessToken } from '../api/axiosClient';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessTokenState] = useState(null);
  const [role, setRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On app load, silently try to restore a session using the HttpOnly cookie.
  useEffect(() => {
    async function tryRestoreSession() {
      try {
        const response = await apiClient.post('/auth/refresh');
        const token = response.data.accessToken;
        setClientToken(token);
        setAccessTokenState(token);
        const decoded = jwtDecode(token);
        setRole(decoded.role);
      } catch (err) {
        // No valid refresh cookie — user simply isn't logged in. Not an error to show.
      } finally {
        setIsLoading(false);
      }
    }
    tryRestoreSession();
  }, []);

  function login(token) {
    setClientToken(token);
    setAccessTokenState(token);
    const decoded = jwtDecode(token);
    setRole(decoded.role);
  }

  function logout() {
    apiClient.post('/auth/logout').catch(() => {});
    clearAccessToken();
    setAccessTokenState(null);
  }

  return (
    <AuthContext.Provider value={{ accessToken, isAuthenticated: !!accessToken, login, logout, isLoading, role }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
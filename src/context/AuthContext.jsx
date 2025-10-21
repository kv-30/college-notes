import { createContext, useState, useContext, useEffect } from 'react';

// Create the auth context
export const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => {
  return useContext(AuthContext);
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is authenticated on initial load
  useEffect(() => {
    const checkAuth = () => {
      const adminStatus = localStorage.getItem('isAdmin');
      // Only set isAdmin to true if the value is explicitly 'true'
      setIsAdmin(adminStatus === 'true');
      setIsLoading(false);
    };

    // Clear any existing admin status to ensure logged out state on refresh/restart
    if (process.env.NODE_ENV === 'development') {
      localStorage.removeItem('isAdmin');
    }
    
    checkAuth();
  }, []);

  // Login function
  const login = () => {
    localStorage.setItem('isAdmin', 'true');
    setIsAdmin(true);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('isAdmin');
    setIsAdmin(false);
  };

  // Context value
  const value = {
    isAdmin,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};
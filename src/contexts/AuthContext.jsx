// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { authAPI } from '../services/api';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     checkAuth();
//   }, []);

//   const checkAuth = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (token) {
//         // Verify the token is still valid by calling getProfile
//         const response = await authAPI.getProfile();
//         setUser(response.data.user);
//       }
//     } catch (error) {
//       console.error('Auth check failed:', error);
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const login = async (email, password) => {
//     try {
//       const response = await authAPI.login({ email, password });
//       const { user, token } = response.data;
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(user));
//       setUser(user);
      
//       return { success: true, user };
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };

//   const register = async (userData) => {
//     try {
//       const response = await authAPI.register(userData);
//       const { user, token } = response.data;
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(user));
//       setUser(user);
      
//       return { success: true, user };
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Registration failed' 
//       };
//     }
//   };

//   const logout = async () => {
//     try {
//       await authAPI.logout();
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       setUser(null);
//     }
//   };

//   const value = {
//     user,
//     loading,
//     login,
//     register,
//     logout,
//     checkAuth,
//     isAdmin: user?.role === 'admin',
//     isAuthenticated: !!user,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

// ✅ Export context properly so it can be imported elsewhere
export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  // const checkAuth = async () => {
  //   try {
  //     const token = localStorage.getItem('token');
  //     if (token) {
  //       const response = await authAPI.getProfile();
  //       setUser(response.data.user);
  //     }
  //   } catch (error) {
  //     console.error('Auth check failed:', error);
  //     localStorage.removeItem('token');
  //     localStorage.removeItem('user');
  //     setUser(null);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const checkAuth = async () => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const response = await authAPI.getProfile();
      const user = response.data.user;
      
      // Check if user is approved (except for admin users)
      if (user.role !== 'admin' && !user.isApproved) {
        console.log('User not approved, logging out...');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        return;
      }
      
      setUser(user);
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  } finally {
    setLoading(false);
  }
};

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { user, token } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  };

  // const register = async (userData) => {
  //   try {
  //     const response = await authAPI.register(userData);
  //     const { user, token } = response.data;

  //     localStorage.setItem('token', token);
  //     localStorage.setItem('user', JSON.stringify(user));
  //     setUser(user);

  //     return { success: true, user };
  //   } catch (error) {
  //     return {
  //       success: false,
  //       error: error.response?.data?.message || 'Registration failed',
  //     };
  //   }
  // };


  const register = async (userData) => {
  try {
    const response = await authAPI.register(userData);
    const { user, token, message } = response.data;

    // Check if user is approved (admin users get token, regular users don't)
    if (token && user.isApproved) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      return { success: true, user, message };
    } else {
      // Regular user - no token, just success message
      return { 
        success: true, 
        user, 
        message: message || 'Registration successful! Please wait for admin approval.' 
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Registration failed',
    };
  }
};
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  const updateProfile = async (userData) => {
    try {
      const response = await authAPI.updateProfile(userData);
      setUser(response.data.user);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return { success: true, user: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Profile update failed',
      };
    }
  };

  const refreshUserData = async () => {
    try {
      const response = await authAPI.getProfile();
      setUser(response.data.user);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return { success: true, user: response.data.user };
    } catch (error) {
      console.error('Failed to refresh user data:', error);
      return {
        success: false,
        error: 'Failed to refresh user data',
      };
    }
  };

  const hasRole = (role) => user?.role === role;
  const hasAnyRole = (roles) => roles.includes(user?.role);

  const getUserPermissions = () => {
    const basePermissions = ['view_accounts', 'process_accounts', 'view_results'];

    if (user?.role === 'admin') {
      return [
        ...basePermissions,
        'manage_users',
        'system_settings',
        'view_all_data',
      ];
    }

    if (user?.role === 'moderator') {
      return [...basePermissions, 'manage_accounts', 'bulk_operations'];
    }

    return basePermissions;
  };

  const hasPermission = (permission) => getUserPermissions().includes(permission);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    checkAuth,
    refreshUserData,

    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator',
    isAuthenticated: !!user,
    hasRole,
    hasAnyRole,
    hasPermission,
    getUserPermissions,

    userId: user?._id,
    userName: user?.name,
    userEmail: user?.email,
    userRole: user?.role,

    userProfile: user
      ? {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
          lastLogin: user.lastLogin,
        }
      : null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// ✅ Keep backward compatibility — some files may import default
export default { AuthProvider, AuthContext };

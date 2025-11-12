// import { useState, useEffect } from 'react';
// import { adminAPI } from '../services/api';

// export const useUsers = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await adminAPI.getAllUsers();
//       setUsers(response.data.users);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to fetch users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteUser = async (userId) => {
//     try {
//       await adminAPI.deleteUser(userId);
//       setUsers(users.filter(user => user._id !== userId));
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to delete user' 
//       };
//     }
//   };

//   const updateUserRole = async (userId, role) => {
//     try {
//       const response = await adminAPI.updateUserRole(userId, { role });
//       setUsers(users.map(user => 
//         user._id === userId ? response.data.user : user
//       ));
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to update user role' 
//       };
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return {
//     users,
//     loading,
//     error,
//     fetchUsers,
//     deleteUser,
//     updateUserRole,
//   };
// };



// import { useState, useEffect } from 'react';
// import { adminAPI } from '../services/api';

// export const useUsers = () => {
//   const [users, setUsers] = useState([]);
//   const [pendingUsers, setPendingUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await adminAPI.getAllUsers();
//       setUsers(response.data.users);
      
//       // Filter pending users from all users
//       const pending = response.data.users.filter(user => !user.isApproved && user.role !== 'admin');
//       setPendingUsers(pending);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to fetch users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchPendingUsers = async () => {
//     try {
//       const response = await adminAPI.getPendingUsers();
//       setPendingUsers(response.data.users);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to fetch pending users');
//     }
//   };

//   const deleteUser = async (userId) => {
//     try {
//       await adminAPI.deleteUser(userId);
//       setUsers(users.filter(user => user._id !== userId));
//       setPendingUsers(pendingUsers.filter(user => user._id !== userId));
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to delete user' 
//       };
//     }
//   };

//   const updateUserRole = async (userId, role) => {
//     try {
//       const response = await adminAPI.updateUserRole(userId, { role });
//       const updatedUser = response.data.user;
      
//       setUsers(users.map(user => 
//         user._id === userId ? updatedUser : user
//       ));
      
//       setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to update user role' 
//       };
//     }
//   };

//   const approveUser = async (userId) => {
//     try {
//       const response = await adminAPI.approveUser(userId);
//       const approvedUser = response.data.user;
      
//       // Update in users list
//       setUsers(users.map(user => 
//         user._id === userId ? approvedUser : user
//       ));
      
//       // Remove from pending users
//       setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
//       return { success: true, user: approvedUser };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to approve user' 
//       };
//     }
//   };

//   const rejectUser = async (userId) => {
//     try {
//       await adminAPI.rejectUser(userId);
      
//       // Remove from both lists
//       setUsers(users.filter(user => user._id !== userId));
//       setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.message || 'Failed to reject user' 
//       };
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return {
//     users,
//     pendingUsers,
//     loading,
//     error,
//     fetchUsers,
//     fetchPendingUsers,
//     deleteUser,
//     updateUserRole,
//     approveUser,
//     rejectUser,
//   };
// };





import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper function to validate token
  const validateToken = () => {
    const token = localStorage.getItem("token");
    if (!token || token === "undefined" || token === "null") {
      throw new Error("Authentication required. Please login again.");
    }
    return token;
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate token before making request
      validateToken();
      
      const response = await adminAPI.getAllUsers();
      setUsers(response.data.users);
      
      // Filter pending users from all users
      const pending = response.data.users.filter(user => !user.isApproved && user.role !== 'admin');
      setPendingUsers(pending);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch users';
      setError(errorMessage);
      
      // Handle authentication errors
      if (err.response?.status === 401 || err.message.includes('Authentication')) {
        console.error('Authentication error:', errorMessage);
        // Don't redirect here, let the component handle it
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingUsers = async () => {
    try {
      validateToken();
      const response = await adminAPI.getPendingUsers();
      setPendingUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch pending users');
    }
  };

  const deleteUser = async (userId) => {
    try {
      validateToken();
      await adminAPI.deleteUser(userId);
      setUsers(users.filter(user => user._id !== userId));
      setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.message || 'Failed to delete user' 
      };
    }
  };

  const updateUserRole = async (userId, role) => {
    try {
      validateToken();
      const response = await adminAPI.updateUserRole(userId, { role });
      const updatedUser = response.data.user;
      
      setUsers(users.map(user => 
        user._id === userId ? updatedUser : user
      ));
      
      setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.message || 'Failed to update user role' 
      };
    }
  };

  const approveUser = async (userId) => {
    try {
      validateToken();
      const response = await adminAPI.approveUser(userId);
      const approvedUser = response.data.user;
      
      // Update in users list
      setUsers(users.map(user => 
        user._id === userId ? approvedUser : user
      ));
      
      // Remove from pending users
      setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
      return { success: true, user: approvedUser };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.message || 'Failed to approve user' 
      };
    }
  };

  const rejectUser = async (userId) => {
    try {
      validateToken();
      await adminAPI.rejectUser(userId);
      
      // Remove from both lists
      setUsers(users.filter(user => user._id !== userId));
      setPendingUsers(pendingUsers.filter(user => user._id !== userId));
      
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.message || 'Failed to reject user' 
      };
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    pendingUsers,
    loading,
    error,
    fetchUsers,
    fetchPendingUsers,
    deleteUser,
    updateUserRole,
    approveUser,
    rejectUser,
  };
};
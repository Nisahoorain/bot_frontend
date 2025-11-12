// import { useState, useEffect } from 'react';
// import { accountsAPI } from '../services/api';

// export const useAccounts = () => {
//   const [accounts, setAccounts] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchAccounts = async () => {
//     try {
//       setLoading(true);
//       const response = await accountsAPI.getAll();
//       setAccounts(response.data);
//       setError(null);
//     } catch (err) {
//       setError(err.response?.data?.error || 'Failed to fetch accounts');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await accountsAPI.getStats();
//       setStats(response.data);
//     } catch (err) {
//       console.error('Failed to fetch stats:', err);
//     }
//   };

//   const addAccount = async (accountData) => {
//     try {
//       await accountsAPI.create(accountData);
//       await fetchAccounts();
//       await fetchStats();
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.error || 'Failed to add account' 
//       };
//     }
//   };

//   const addBulkAccounts = async (accountsData) => {
//     try {
//       const response = await accountsAPI.createBulk({ accounts: accountsData });
//       await fetchAccounts();
//       await fetchStats();
//       return { success: true, data: response.data };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.error || 'Failed to add accounts' 
//       };
//     }
//   };

//   const deleteAccount = async (username) => {
//     try {
//       await accountsAPI.delete(username);
//       await fetchAccounts();
//       await fetchStats();
//       return { success: true };
//     } catch (err) {
//       return { 
//         success: false, 
//         error: err.response?.data?.error || 'Failed to delete account' 
//       };
//     }
//   };

//   useEffect(() => {
//     fetchAccounts();
//     fetchStats();
//   }, []);

//   return {
//     accounts,
//     stats,
//     loading,
//     error,
//     fetchAccounts,
//     fetchStats,
//     addAccount,
//     addBulkAccounts,
//     deleteAccount,
//   };
// };

// src/hooks/useAccounts.js
import { useState, useEffect, useContext, useCallback } from 'react';
import { accountsAPI, gamesAPI, apiUtils } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';

export const useAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [stats, setStats] = useState(null);
  const [gameStats, setGameStats] = useState({});
  const [availableGames, setAvailableGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [operationLoading, setOperationLoading] = useState(false);
  
  const { isAuthenticated, user } = useContext(AuthContext);

  // Clear error helper
  const clearError = () => setError(null);

  // Fetch all accounts for current user
  const fetchAccounts = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      clearError();
      const response = await accountsAPI.getAll();
      setAccounts(response.data || []);
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      console.error('Failed to fetch accounts:', apiUtils.getErrorDetails(err));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Fetch account statistics for current user
  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await accountsAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch stats:', apiUtils.getErrorDetails(err));
      // Don't set error for stats as it's not critical
    }
  }, [isAuthenticated]);

  // Fetch game-specific statistics for current user
  // const fetchGameStats = useCallback(async () => {
  //   if (!isAuthenticated) return;
    
  //   try {
  //     const response = await gamesAPI.getStats();
  //     setGameStats(response.data || {});
  //   } catch (err) {
  //     console.error('Failed to fetch game stats:', apiUtils.getErrorDetails(err));
  //   }
  // }, [isAuthenticated]);

  // Fetch available games from user's accounts
  // const fetchAvailableGames = useCallback(async () => {
  //   if (!isAuthenticated) return;
    
  //   try {
  //     const response = await accountsAPI.getAvailableGames();
  //     setAvailableGames(response.data || []);
  //   } catch (err) {
  //     console.error('Failed to fetch available games:', apiUtils.getErrorDetails(err));
  //     // Extract games from existing accounts as fallback
  //     const gamesFromAccounts = [...new Set(accounts.map(acc => acc.game).filter(Boolean))];
  //     setAvailableGames(gamesFromAccounts);
  //   }
  // }, [isAuthenticated, accounts]);




  
  // Get accounts summary by game
  const fetchAccountsSummary = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await accountsAPI.getSummary();
      return response.data;
    } catch (err) {
      console.error('Failed to fetch accounts summary:', apiUtils.getErrorDetails(err));
      return null;
    }
  }, [isAuthenticated]);

  // Add single account for current user
  const addAccount = async (accountData) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required. Please login to add accounts.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      await accountsAPI.create(accountData);
      
      // Refresh all data
      await Promise.all([
        fetchAccounts(),
        fetchStats(),
        // fetchAvailableGames(),
        // fetchGameStats()
      ]);
      
      return { success: true };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Add bulk accounts for current user
  const addBulkAccounts = async (accountsData) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required. Please login to add accounts.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      const response = await accountsAPI.createBulk(accountsData);
      
      // Refresh all data
      await Promise.all([
        fetchAccounts(),
        fetchStats(),
        // fetchAvailableGames(),
        // fetchGameStats()
      ]);
      
      return { 
        success: true, 
        data: response.data,
        message: `Successfully added ${response.data?.added || accountsData.length} accounts`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Delete account for current user
  const deleteAccount = async (username) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      await accountsAPI.delete(username);
      
      // Refresh all data
      await Promise.all([
        fetchAccounts(),
        fetchStats(),
        // fetchAvailableGames()
      ]);
      
      return { success: true };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Delete all accounts for current user
  const deleteAllAccounts = async () => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      const response = await accountsAPI.deleteAll();
      
      // Refresh all data
      await Promise.all([
        fetchAccounts(),
        fetchStats(),
        // fetchAvailableGames(),
        // fetchGameStats()
      ]);
      
      return { 
        success: true, 
        data: response.data,
        message: `Successfully deleted ${response.data?.deletedCount || 'all'} accounts`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Get accounts by specific game for current user
  const getAccountsByGame = useCallback(async (game) => {
    if (!isAuthenticated) return [];
    
    try {
      if (game === 'all') {
        return accounts;
      }
      
      const response = await accountsAPI.getByGame(game);
      return response.data || [];
    } catch (err) {
      console.error(`Failed to fetch ${game} accounts:`, apiUtils.getErrorDetails(err));
      // Fallback to client-side filtering
      return accounts.filter(acc => acc.game === game);
    }
  }, [isAuthenticated, accounts]);

  // Get unprocessed accounts for current user
  const getUnprocessedAccounts = useCallback(async (game = 'all') => {
    if (!isAuthenticated) return [];
    
    try {
      const response = await accountsAPI.getUnprocessed(game);
      return response.data || [];
    } catch (err) {
      console.error('Failed to fetch unprocessed accounts:', apiUtils.getErrorDetails(err));
      // Fallback to client-side filtering
      const filtered = game === 'all' 
        ? accounts 
        : accounts.filter(acc => acc.game === game);
      return filtered.filter(acc => !acc.processed);
    }
  }, [isAuthenticated, accounts]);

  // Reset accounts for specific game for current user
  const resetGameAccounts = async (game) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      const response = await accountsAPI.resetGame(game);
      
      // Refresh all data
      await Promise.all([
        fetchAccounts(),
        fetchStats(),
        // fetchGameStats()
      ]);
      
      return { 
        success: true, 
        data: response.data,
        message: response.data?.message || `Successfully reset ${game} accounts`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Update account for current user
  const updateAccount = async (username, updates) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      const response = await accountsAPI.update(username, updates);
      
      // Refresh accounts to get updated data
      await fetchAccounts();
      
      return { 
        success: true, 
        data: response.data,
        message: 'Account updated successfully'
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage,
        details: apiUtils.getErrorDetails(err)
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Get filtered accounts by various criteria
  const getFilteredAccounts = useCallback((filters = {}) => {
    let filtered = [...accounts];

    if (filters.game && filters.game !== 'all') {
      filtered = filtered.filter(acc => acc.game === filters.game);
    }

    if (filters.status === 'processed') {
      filtered = filtered.filter(acc => acc.processed);
    } else if (filters.status === 'unprocessed') {
      filtered = filtered.filter(acc => !acc.processed);
    }

    if (filters.success !== undefined) {
      filtered = filtered.filter(acc => acc.success === filters.success);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(acc => 
        acc.username.toLowerCase().includes(searchLower) ||
        (acc.game && acc.game.toLowerCase().includes(searchLower))
      );
    }

    return filtered;
  }, [accounts]);

  // Get account by username for current user
  const getAccount = useCallback((username) => {
    return accounts.find(acc => acc.username === username);
  }, [accounts]);

  // Calculate real-time stats from accounts (client-side fallback)
  const calculateClientStats = useCallback(() => {
    const total = accounts.length;
    const processed = accounts.filter(acc => acc.processed).length;
    const successful = accounts.filter(acc => acc.success).length;
    const totalScore = accounts.reduce((sum, acc) => sum + (acc.score || 0), 0);
    const successRate = processed > 0 ? (successful / processed) * 100 : 0;
    const averageScore = successful > 0 ? totalScore / successful : 0;

    return {
      total,
      processed,
      successful,
      failed: processed - successful,
      totalScore,
      successRate,
      averageScore,
      pending: total - processed
    };
  }, [accounts]);

  // Initialize all data
  useEffect(() => {
    if (isAuthenticated) {
      const loadAllData = async () => {
        await Promise.all([
          fetchAccounts(),
          fetchStats(),
          // fetchAvailableGames(),
          // fetchGameStats()
        ]);
      };
      
      loadAllData();
    } else {
      // Clear data when user logs out
      setAccounts([]);
      setStats(null);
      setGameStats({});
      setAvailableGames([]);
      setError(null);
    }
  }, [
    isAuthenticated, 
    fetchAccounts, 
    fetchStats, 
    // fetchAvailableGames, 
    // fetchGameStats
  ]);

  // Provide client-side stats as fallback
  const currentStats = stats || calculateClientStats();

  return {
    // State
    accounts,
    stats: currentStats,
    gameStats,
    availableGames,
    loading: loading || operationLoading,
    error,
    
    // Core operations
    fetchAccounts,
    fetchStats,
    addAccount,
    addBulkAccounts,
    deleteAccount,
    deleteAllAccounts,
    updateAccount,
    
    // Game-specific operations
    getAccountsByGame,
    getUnprocessedAccounts,
    resetGameAccounts,
    // fetchAvailableGames,
    fetchAccountsSummary,
    
    // Utility functions
    getFilteredAccounts,
    getAccount,
    clearError,
    refetch: fetchAccounts,
    
    // Derived data
    totalAccounts: accounts.length,
    processedAccounts: accounts.filter(acc => acc.processed).length,
    successfulAccounts: accounts.filter(acc => acc.success).length,
    
    // User context
    isAuthenticated,
    userId: user?._id,
  };
};
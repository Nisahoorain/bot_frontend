// // import { useState, useEffect, useRef } from 'react';
// // import { processingAPI } from '../services/api';

// // export const useProcessing = () => {
// //   const [status, setStatus] = useState({
// //     isProcessing: false,
// //     progress: [],
// //     totalAccounts: 0,
// //     processedAccounts: 0,
// //     successfulAccounts: 0,
// //     successRate: 0,
// //     elapsedTime: 0
// //   });
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);
// //   const intervalRef = useRef();

// //   const fetchStatus = async () => {
// //     try {
// //       const response = await processingAPI.getStatus();
// //       setStatus(response.data);
// //       setError(null);
// //     } catch (err) {
// //       setError(err.response?.data?.error || 'Failed to fetch status');
// //     }
// //   };

// //   const startProcessing = async () => {
// //     try {
// //       setLoading(true);
// //       setError(null);
// //       await processingAPI.start();
// //       await fetchStatus();
      
// //       // Start polling for updates
// //       if (intervalRef.current) {
// //         clearInterval(intervalRef.current);
// //       }
// //       intervalRef.current = setInterval(fetchStatus, 3000);
      
// //       return { success: true };
// //     } catch (err) {
// //       setError(err.response?.data?.error || 'Failed to start processing');
// //       return { success: false };
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const stopProcessing = async () => {
// //     try {
// //       setLoading(true);
// //       await processingAPI.stop();
// //       if (intervalRef.current) {
// //         clearInterval(intervalRef.current);
// //       }
// //       await fetchStatus();
// //       return { success: true };
// //     } catch (err) {
// //       setError(err.response?.data?.error || 'Failed to stop processing');
// //       return { success: false };
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchStatus();
    
// //     return () => {
// //       if (intervalRef.current) {
// //         clearInterval(intervalRef.current);
// //       }
// //     };
// //   }, []);

// //   return {
// //     status,
// //     loading,
// //     error,
// //     startProcessing,
// //     stopProcessing,
// //     fetchStatus,
// //   };
// // };

// // src/hooks/useProcessing.js
// import { useState, useEffect, useRef, useContext, useCallback } from 'react';
// import { processingAPI, multiGameAPI, apiUtils } from '../services/api';
// import { AuthContext } from '../contexts/AuthContext';

// export const useProcessing = () => {
//   const [status, setStatus] = useState({
//     isProcessing: false,
//     progress: [],
//     totalAccounts: 0,
//     processedAccounts: 0,
//     successfulAccounts: 0,
//     successRate: 0,
//     elapsedTime: 0,
//     currentBatch: 0,
//     totalBatches: 0,
//     currentGame: null,
//     startTime: null
//   });
//   const [results, setResults] = useState({
//     results: [],
//     summary: {
//       total: 0,
//       successful: 0,
//       failed: 0,
//       totalScore: 0,
//       averageScore: 0,
//       successRate: 0
//     }
//   });
//   const [multiGameStatus, setMultiGameStatus] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [operationLoading, setOperationLoading] = useState(false);
//   const [error, setError] = useState(null);
  
//   const intervalRef = useRef();
//   const { isAuthenticated, user } = useContext(AuthContext);

//   // Clear error helper
//   const clearError = () => setError(null);

//   // Fetch processing status for current user
//   const fetchStatus = useCallback(async () => {
//     if (!isAuthenticated) return;
    
//     try {
//       const response = await processingAPI.getStatus();
//       setStatus(prev => ({
//         ...prev,
//         ...response.data
//       }));
//       setError(null);
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       console.error('Failed to fetch processing status:', apiUtils.getErrorDetails(err));
//     }
//   }, [isAuthenticated]);

//   // Fetch processing progress for current user
//   const fetchProgress = useCallback(async () => {
//     if (!isAuthenticated) return;
    
//     try {
//       const response = await processingAPI.getProgress();
//       setStatus(prev => ({
//         ...prev,
//         ...response.data
//       }));
//     } catch (err) {
//       console.error('Failed to fetch progress:', apiUtils.getErrorDetails(err));
//     }
//   }, [isAuthenticated]);

//   // Fetch processing results for current user
//   // const fetchResults = useCallback(async () => {
//   //   if (!isAuthenticated) return;
    
//   //   try {
//   //     // const response = await processingAPI.getResults();
//   //     setResults(response.data || {
//   //       results: [],
//   //       summary: {
//   //         total: 0,
//   //         successful: 0,
//   //         failed: 0,
//   //         totalScore: 0,
//   //         averageScore: 0,
//   //         successRate: 0
//   //       }
//   //     });
//   //   } catch (err) {
//   //     console.error('Failed to fetch results:', apiUtils.getErrorDetails(err));
//   //   }
//   // }, [isAuthenticated]);

//   // Fetch processing summary for current user
//   const fetchSummary = useCallback(async () => {
//     if (!isAuthenticated) return;
    
//     try {
//       const response = await processingAPI.getSummary();
//       return response.data;
//     } catch (err) {
//       console.error('Failed to fetch processing summary:', apiUtils.getErrorDetails(err));
//       return null;
//     }
//   }, [isAuthenticated]);

//   // Fetch multi-game processing status
//   // const fetchMultiGameStatus = useCallback(async () => {
//   //   if (!isAuthenticated) return;
    
//   //   try {
//   //     const response = await multiGameAPI.getMultiGameStatus();
//   //     setMultiGameStatus(response.data || {});
//   //   } catch (err) {
//   //     console.error('Failed to fetch multi-game status:', apiUtils.getErrorDetails(err));
//   //   }
//   // }, [isAuthenticated]);

//   // Start processing for current user
//   const startProcessing = async (game = 'all', options = {}) => {
//     if (!isAuthenticated) {
//       return { 
//         success: false, 
//         error: 'Authentication required. Please login to start processing.' 
//       };
//     }

//     try {
//       setOperationLoading(true);
//       clearError();
      
//       const response = await processingAPI.start({ game, ...options });
      
//       // Start polling for updates
//       startPolling();
      
//       return { 
//         success: true, 
//         data: response.data,
//         message: `Processing started for ${game !== 'all' ? game : 'all'} accounts`
//       };
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       return { 
//         success: false, 
//         error: errorMessage,
//         details: apiUtils.getErrorDetails(err)
//       };
//     } finally {
//       setOperationLoading(false);
//     }
//   };

//   // Start multi-game processing for current user
//   const startMultiGameProcessing = async (games, options = {}) => {
//     if (!isAuthenticated) {
//       return { 
//         success: false, 
//         error: 'Authentication required. Please login to start processing.' 
//       };
//     }

//     if (!games || !Array.isArray(games) || games.length === 0) {
//       return { 
//         success: false, 
//         error: 'Please specify at least one game to process.' 
//       };
//     }

//     try {
//       setOperationLoading(true);
//       clearError();
      
//       const response = await processingAPI.startMultiGame(games, options);
      
//       // Start polling for updates
//       startPolling();
      
//       return { 
//         success: true, 
//         data: response.data,
//         message: `Multi-game processing started for: ${games.join(', ')}`
//       };
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       return { 
//         success: false, 
//         error: errorMessage,
//         details: apiUtils.getErrorDetails(err)
//       };
//     } finally {
//       setOperationLoading(false);
//     }
//   };

//   // Stop processing for current user
//   const stopProcessing = async () => {
//     if (!isAuthenticated) {
//       return { 
//         success: false, 
//         error: 'Authentication required.' 
//       };
//     }

//     try {
//       setOperationLoading(true);
//       clearError();
      
//       const response = await processingAPI.stop();
      
//       // Stop polling
//       stopPolling();
      
//       // Fetch final status
//       await Promise.all([
//         fetchStatus(),
//         // fetchResults()
//       ]);
      
//       return { 
//         success: true, 
//         data: response.data,
//         message: 'Processing stopped successfully'
//       };
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       return { 
//         success: false, 
//         error: errorMessage,
//         details: apiUtils.getErrorDetails(err)
//       };
//     } finally {
//       setOperationLoading(false);
//     }
//   };

//   // Stop multi-game processing for current user
//   const stopMultiGameProcessing = async () => {
//     if (!isAuthenticated) {
//       return { 
//         success: false, 
//         error: 'Authentication required.' 
//       };
//     }

//     try {
//       setOperationLoading(true);
//       clearError();
      
//       const response = await multiGameAPI.stopMultiGame();
      
//       // Stop polling
//       stopPolling();
      
//       // Fetch final status
//       // await fetchMultiGameStatus();
      
//       return { 
//         success: true, 
//         data: response.data,
//         message: 'Multi-game processing stopped successfully'
//       };
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       return { 
//         success: false, 
//         error: errorMessage,
//         details: apiUtils.getErrorDetails(err)
//       };
//     } finally {
//       setOperationLoading(false);
//     }
//   };

//   // Reset processing state for current user
//   const resetProcessing = async () => {
//     if (!isAuthenticated) {
//       return { 
//         success: false, 
//         error: 'Authentication required.' 
//       };
//     }

//     try {
//       setOperationLoading(true);
//       clearError();
      
//       const response = await processingAPI.reset();
      
//       // Stop polling
//       stopPolling();
      
//       // Refresh all data
//       await Promise.all([
//         fetchStatus(),
//         // fetchResults()
//       ]);
      
//       return { 
//         success: true, 
//         data: response.data,
//         message: 'Processing state reset successfully'
//       };
//     } catch (err) {
//       const errorMessage = apiUtils.getErrorMessage(err);
//       setError(errorMessage);
//       return { 
//         success: false, 
//         error: errorMessage,
//         details: apiUtils.getErrorDetails(err)
//       };
//     } finally {
//       setOperationLoading(false);
//     }
//   };

//   // Start polling for real-time updates
//   const startPolling = useCallback(() => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//     }
    
//     intervalRef.current = setInterval(async () => {
//       if (isAuthenticated) {
//         await Promise.all([
//           fetchStatus(),
//           fetchProgress(),
//           // fetchResults()
//         ]);
        
//         // Check if processing is still active
//         const currentStatus = await processingAPI.getStatus().catch(() => ({ data: { isProcessing: false } }));
//         if (!currentStatus.data.isProcessing) {
//           stopPolling();
//         }
//       }
//     }, 2000); // Poll every 2 seconds
//   }, [isAuthenticated, fetchStatus, fetchProgress]);

//   // Stop polling
//   const stopPolling = useCallback(() => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }
//   }, []);

//   // Get processing statistics
//   const getProcessingStats = useCallback(() => {
//     const {
//       totalAccounts,
//       processedAccounts,
//       successfulAccounts,
//       successRate,
//       elapsedTime
//     } = status;

//     const failedAccounts = processedAccounts - successfulAccounts;
//     const pendingAccounts = totalAccounts - processedAccounts;
//     const progressPercentage = totalAccounts > 0 ? (processedAccounts / totalAccounts) * 100 : 0;

//     return {
//       totalAccounts,
//       processedAccounts,
//       successfulAccounts,
//       failedAccounts,
//       pendingAccounts,
//       successRate,
//       progressPercentage,
//       elapsedTime: Math.round(elapsedTime / 1000), // Convert to seconds
//       estimatedTimeRemaining: pendingAccounts > 0 && processedAccounts > 0 
//         ? Math.round((elapsedTime / processedAccounts) * pendingAccounts / 1000)
//         : 0
//     };
//   }, [status]);

//   // Get real-time progress for display
//   const getRealTimeProgress = useCallback(() => {
//     return status.progress.map(item => ({
//       username: item.username,
//       game: item.game,
//       status: item.status,
//       success: item.success,
//       message: item.message,
//       score: item.score || 0,
//       processingTime: item.processingTime || 0,
//       startTime: item.startTime,
//       endTime: item.endTime,
//       duration: item.endTime && item.startTime ? item.endTime - item.startTime : null
//     }));
//   }, [status.progress]);

//   // Get batch progress information
//   const getBatchProgress = useCallback(() => {
//     const { currentBatch, totalBatches } = status;
//     const batchProgress = totalBatches > 0 ? (currentBatch / totalBatches) * 100 : 0;

//     return {
//       currentBatch,
//       totalBatches,
//       batchProgress,
//       hasBatches: totalBatches > 0
//     };
//   }, [status]);

//   // Initialize processing data
//   useEffect(() => {
//     if (isAuthenticated) {
//       const initializeProcessing = async () => {
//         await Promise.all([
//           fetchStatus(),
//           // fetchResults(),
//           // fetchMultiGameStatus()
//         ]);
        
//         // Start polling if processing is active
//         if (status.isProcessing) {
//           startPolling();
//         }
//       };
      
//       initializeProcessing();
//     } else {
//       // Clear data and stop polling when user logs out
//       setStatus({
//         isProcessing: false,
//         progress: [],
//         totalAccounts: 0,
//         processedAccounts: 0,
//         successfulAccounts: 0,
//         successRate: 0,
//         elapsedTime: 0,
//         currentBatch: 0,
//         totalBatches: 0,
//         currentGame: null,
//         startTime: null
//       });
//       setResults({
//         results: [],
//         summary: {
//           total: 0,
//           successful: 0,
//           failed: 0,
//           totalScore: 0,
//           averageScore: 0,
//           successRate: 0
//         }
//       });
//       setMultiGameStatus({});
//       setError(null);
//       stopPolling();
//     }
//   }, [
//     isAuthenticated, 
//     fetchStatus, 
//     // fetchResults, 
//     // fetchMultiGameStatus, 

//     startPolling, 
//     stopPolling,
//     status.isProcessing
//   ]);

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       stopPolling();
//     };
//   }, [stopPolling]);

//   return {
//     // State
//     status,
//     results,
//     multiGameStatus,
//     loading: loading || operationLoading,
//     error,
    
//     // Core operations
//     startProcessing,
//     stopProcessing,
//     startMultiGameProcessing,
//     stopMultiGameProcessing,
//     resetProcessing,
    
//     // Data fetching
//     fetchStatus,
//     fetchProgress,
//     // fetchResults,
//     fetchSummary,
//     // fetchMultiGameStatus,
    
//     // Utility functions
//     getProcessingStats,
//     getRealTimeProgress,
//     getBatchProgress,
//     clearError,
//     refetch: fetchStatus,
    
//     // Derived data
//     isProcessing: status.isProcessing,
//     progress: status.progress,
//     currentGame: status.currentGame,
    
//     // User context
//     isAuthenticated,
//     userId: user?._id,
//   };
// };



// src/hooks/useProcessing.js
import { useState, useEffect, useRef, useContext, useCallback } from 'react';
import { processingAPI, webSocketService, apiUtils } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';

export const useProcessing = () => {
  const [status, setStatus] = useState({
    isProcessing: false,
    currentProcess: null,
    progress: [],
    totalAccounts: 0,
    processedAccounts: 0,
    successfulAccounts: 0,
    failedAccounts: 0,
    successRate: 0,
    elapsedTime: 0,
    currentBatch: 0,
    totalBatches: 0,
    currentGame: null,
    startTime: null
  });

  const [terminalLogs, setTerminalLogs] = useState([]);
  const [results, setResults] = useState({
    results: [],
    summary: {
      total: 0,
      successful: 0,
      failed: 0,
      totalScore: 0,
      averageScore: 0,
      successRate: 0
    }
  });
  
  const [multiGameStatus, setMultiGameStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [operationLoading, setOperationLoading] = useState(false);
  const [error, setError] = useState(null);
  const [webSocketState, setWebSocketState] = useState('disconnected');
  
  const intervalRef = useRef();
  const unsubscribeRef = useRef([]);
  const { isAuthenticated, user } = useContext(AuthContext);

  // Clear error helper
  const clearError = () => setError(null);

  // Add log to terminal with improved formatting
  const addLog = useCallback((message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = typeof message === 'string' ? message : 
                      message?.message || JSON.stringify(message);
    
    setTerminalLogs(prev => {
      const newLogs = [...prev, { 
        id: Date.now() + Math.random(), 
        message: logMessage, 
        type, 
        timestamp 
      }];
      // Keep only last 500 logs to prevent memory issues in production
      return newLogs.slice(-500);
    });
  }, []);

  // Clear terminal logs
  const clearLogs = useCallback(() => {
    setTerminalLogs([]);
  }, []);

  // Fetch processing status for current user
  const fetchStatus = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await processingAPI.getStatus();
      setStatus(prev => ({
        ...prev,
        ...response.data
      }));
      setError(null);
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      setError(errorMessage);
      console.error('Failed to fetch processing status:', apiUtils.getErrorDetails(err));
    }
  }, [isAuthenticated]);

  // Fetch processing progress for current user
  const fetchProgress = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await processingAPI.getProgress();
      setStatus(prev => ({
        ...prev,
        ...response.data
      }));
    } catch (err) {
      console.error('Failed to fetch progress:', apiUtils.getErrorDetails(err));
    }
  }, [isAuthenticated]);

  // Fetch processing summary for current user
  const fetchSummary = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await processingAPI.getSummary();
      return response.data;
    } catch (err) {
      console.error('Failed to fetch processing summary:', apiUtils.getErrorDetails(err));
      return null;
    }
  }, [isAuthenticated]);

  // Initialize WebSocket connection and listeners
  const initializeWebSocket = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      setWebSocketState('connecting');
      addLog('🔌 Connecting to WebSocket...', 'info');

      await webSocketService.connect();

      // Set up all WebSocket listeners
      const unsubscribers = [
        // Connection status listeners
        webSocketService.subscribe('connected', (data) => {
          setWebSocketState('connected');
          addLog('✅ WebSocket connected successfully', 'success');
        }),

        webSocketService.subscribe('authenticated', (data) => {
          setWebSocketState('authenticated');
          addLog('🔐 WebSocket authentication successful', 'success');
        }),

        webSocketService.subscribe('disconnected', (data) => {
          setWebSocketState('disconnected');
          addLog('🔌 WebSocket disconnected', 'warning');
        }),

        // Processing event listeners
        webSocketService.subscribe('processing_progress', (data) => {
          setStatus(prev => ({
            ...prev,
            ...data,
            isProcessing: true,
            currentProcess: data.processType || prev.currentProcess
          }));

          if (data.message) {
            addLog(data.message, data.type || 'info');
          }
        }),

        webSocketService.subscribe('account_update', (data) => {
          const { username, status: accountStatus, message, balance, rewards } = data;
          
          let logMessage = `👤 ${username}: ${message}`;
          if (balance !== undefined && balance !== null) {
            logMessage += ` | Balance: ${balance}`;
          }
          if (rewards && Object.keys(rewards).length > 0) {
            logMessage += ` | Rewards: ${JSON.stringify(rewards)}`;
          }

          addLog(logMessage, accountStatus === 'success' ? 'success' : 
                 accountStatus === 'failed' ? 'error' : 'info');
        }),

        webSocketService.subscribe('processing_started', (data) => {
          setStatus(prev => ({
            ...prev,
            isProcessing: true,
            currentProcess: data.processType,
            startTime: data.timestamp || new Date().toISOString()
          }));
          addLog(`🚀 Processing started: ${data.message}`, 'success');
        }),

        webSocketService.subscribe('processing_complete', (data) => {
          setStatus(prev => ({
            ...prev,
            isProcessing: false,
            currentProcess: null,
            ...data
          }));

          const successRate = data.successRate || (data.totalProcessed > 0 ? 
            Math.round((data.successfulAccounts / data.totalProcessed) * 100) : 0);
          
          addLog(`✅ Processing completed: ${data.totalProcessed} accounts, ${successRate}% success rate`, 'success');
          
          // Stop polling when processing completes
          stopPolling();
        }),

        webSocketService.subscribe('batch_complete', (data) => {
          addLog(`📦 Batch ${data.batchNumber}/${data.totalBatches} completed: ${data.processed} accounts`, 'info');
        }),

        // Error handling
        webSocketService.subscribe('error', (data) => {
          const errorMsg = data.message || 'Unknown error occurred';
          addLog(`❌ Error: ${errorMsg}`, 'error');
          setError(errorMsg);
        }),

        webSocketService.subscribe('reconnection_failed', (data) => {
          addLog('❌ WebSocket reconnection failed. Please refresh the page.', 'error');
          setWebSocketState('error');
        })
      ];

      unsubscribeRef.current = unsubscribers;

    } catch (error) {
      console.error('WebSocket initialization failed:', error);
      setWebSocketState('error');
      addLog('❌ WebSocket connection failed', 'error');
    }
  }, [isAuthenticated, addLog]);

  // Clean up WebSocket listeners
  const cleanupWebSocket = useCallback(() => {
    unsubscribeRef.current.forEach(unsubscribe => unsubscribe());
    unsubscribeRef.current = [];
    webSocketService.disconnect();
    setWebSocketState('disconnected');
  }, []);

  // Start specific processing type with enhanced error handling
  const startProcessing = async (processType, options = {}) => {
    if (!isAuthenticated) {
      addLog('❌ Authentication required. Please login to start processing.', 'error');
      return { 
        success: false, 
        error: 'Authentication required' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      
      // Ensure WebSocket is connected before starting processing
      if (webSocketState !== 'authenticated') {
        await initializeWebSocket();
      }

      let response;
      const processedOptions = { ...options };
      
      // Set default parameters for processes that require them
      switch (processType) {
        case 'cashback':
          if (!processedOptions.game) processedOptions.game = 'all';
          response = await processingAPI.startCashback(processedOptions);
          break;
        case 'pothli':
          if (!processedOptions.game) processedOptions.game = 'all';
          response = await processingAPI.startClaim(processedOptions);
          break;
        case 'wheelspin':
          response = await processingAPI.start(processedOptions);
          break;
        case 'weekends-wheelspin':
          response = await processingAPI.startWeekendWheel(processedOptions);
          break;
        case 'superRoulette':
          response = await processingAPI.startRoulette(processedOptions);
          break;
        default:
          throw new Error(`Unknown process type: ${processType}`);
      }

      // Update status immediately
      setStatus(prev => ({
        ...prev,
        isProcessing: true,
        currentProcess: processType,
        startTime: new Date().toISOString()
      }));

      addLog(`🚀 Started ${processType} processing`, 'success');
      
      // Start polling as backup to WebSocket
      startPolling();
      
      return { 
        success: true, 
        data: response.data,
        message: `${processType} processing started successfully`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      const errorDetails = apiUtils.getErrorDetails(err);
      
      addLog(`❌ Failed to start ${processType}: ${errorMessage}`, 'error');
      setError(errorMessage);
      
      return { 
        success: false, 
        error: errorMessage,
        details: errorDetails
      };
    } finally {
      setOperationLoading(false);
    }
  };

  // Start multi-game processing for current user
  const startMultiGameProcessing = async (games, options = {}) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required' 
      };
    }

    if (!games || !Array.isArray(games) || games.length === 0) {
      return { 
        success: false, 
        error: 'Please specify at least one game to process.' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      
      // Ensure WebSocket is connected
      if (webSocketState !== 'authenticated') {
        await initializeWebSocket();
      }

      const response = await processingAPI.startMultiGame(games, options);
      
      setStatus(prev => ({
        ...prev,
        isProcessing: true,
        currentProcess: 'multi-game',
        startTime: new Date().toISOString()
      }));

      addLog(`🚀 Started multi-game processing for: ${games.join(', ')}`, 'success');
      
      // Start polling as backup
      startPolling();
      
      return { 
        success: true, 
        data: response.data,
        message: `Multi-game processing started for: ${games.join(', ')}`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      addLog(`❌ Failed to start multi-game processing: ${errorMessage}`, 'error');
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

  // Stop specific processing type
  const stopProcessing = async (processType = null) => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required' 
      };
    }

    // If no processType provided, use current process
    const targetProcess = processType || status.currentProcess;

    try {
      setOperationLoading(true);
      clearError();
      
      let response;
      switch (targetProcess) {
        case 'cashback':
          response = await processingAPI.stopCashback();
          break;
        case 'pothli':
          response = await processingAPI.stopClaim();
          break;
        case 'wheelspin':
          response = await processingAPI.stop();
          break;
        case 'weekends-wheelspin':
          response = await processingAPI.stopWeekendWheel();
          break;
        case 'superRoulette':
          response = await processingAPI.stopRoulette();
          break;
        case 'multi-game':
          response = await processingAPI.stop();
          break;
        default:
          // Try stopping regular processing as fallback
          response = await processingAPI.stop();
      }

      setStatus(prev => ({
        ...prev,
        isProcessing: false,
        currentProcess: null
      }));

      addLog(`🛑 Stopped ${targetProcess || 'processing'}`, 'warning');
      
      // Stop polling
      stopPolling();
      
      // Fetch final status
      await fetchStatus();
      
      return { 
        success: true, 
        data: response.data,
        message: `${targetProcess || 'Processing'} stopped successfully`
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      addLog(`❌ Failed to stop processing: ${errorMessage}`, 'error');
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

  // Stop multi-game processing for current user
  const stopMultiGameProcessing = async () => {
    return stopProcessing('multi-game');
  };

  // Reset processing state for current user
  const resetProcessing = async () => {
    if (!isAuthenticated) {
      return { 
        success: false, 
        error: 'Authentication required' 
      };
    }

    try {
      setOperationLoading(true);
      clearError();
      
      // Stop any ongoing processing first
      if (status.isProcessing) {
        await stopProcessing();
      }
      
      const response = await processingAPI.reset();
      
      // Stop polling
      stopPolling();
      
      // Reset all state
      setStatus({
        isProcessing: false,
        currentProcess: null,
        progress: [],
        totalAccounts: 0,
        processedAccounts: 0,
        successfulAccounts: 0,
        failedAccounts: 0,
        successRate: 0,
        elapsedTime: 0,
        currentBatch: 0,
        totalBatches: 0,
        currentGame: null,
        startTime: null
      });

      addLog('🔄 Processing state reset successfully', 'info');
      
      return { 
        success: true, 
        data: response.data,
        message: 'Processing state reset successfully'
      };
    } catch (err) {
      const errorMessage = apiUtils.getErrorMessage(err);
      addLog(`❌ Failed to reset processing: ${errorMessage}`, 'error');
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

  // Start polling for real-time updates (backup to WebSocket)
  const startPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    intervalRef.current = setInterval(async () => {
      if (isAuthenticated && status.isProcessing) {
        try {
          await Promise.all([
            fetchStatus(),
            fetchProgress(),
          ]);
        } catch (error) {
          console.error('Polling error:', error);
        }
      }
    }, 5000); // Poll every 5 seconds as backup
  }, [isAuthenticated, fetchStatus, fetchProgress, status.isProcessing]);

  // Stop polling
  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Get processing statistics
  const getProcessingStats = useCallback(() => {
    const {
      totalAccounts,
      processedAccounts,
      successfulAccounts,
      successRate,
      elapsedTime
    } = status;

    const failedAccounts = processedAccounts - successfulAccounts;
    const pendingAccounts = totalAccounts - processedAccounts;
    const progressPercentage = totalAccounts > 0 ? (processedAccounts / totalAccounts) * 100 : 0;

    return {
      totalAccounts,
      processedAccounts,
      successfulAccounts,
      failedAccounts,
      pendingAccounts,
      successRate,
      progressPercentage,
      elapsedTime: Math.round(elapsedTime / 1000), // Convert to seconds
      estimatedTimeRemaining: pendingAccounts > 0 && processedAccounts > 0 
        ? Math.round((elapsedTime / processedAccounts) * pendingAccounts / 1000)
        : 0
    };
  }, [status]);

  // Get real-time progress for display
  const getRealTimeProgress = useCallback(() => {
    return status.progress.map(item => ({
      username: item.username,
      game: item.game,
      status: item.status,
      success: item.success,
      message: item.message,
      score: item.score || 0,
      processingTime: item.processingTime || 0,
      startTime: item.startTime,
      endTime: item.endTime,
      duration: item.endTime && item.startTime ? item.endTime - item.startTime : null
    }));
  }, [status.progress]);

  // Get batch progress information
  const getBatchProgress = useCallback(() => {
    const { currentBatch, totalBatches } = status;
    const batchProgress = totalBatches > 0 ? (currentBatch / totalBatches) * 100 : 0;

    return {
      currentBatch,
      totalBatches,
      batchProgress,
      hasBatches: totalBatches > 0
    };
  }, [status]);

  // Initialize processing data and WebSocket
  useEffect(() => {
    if (isAuthenticated) {
      const initializeProcessing = async () => {
        await Promise.all([
          fetchStatus(),
        ]);
        
        // Initialize WebSocket connection
        initializeWebSocket();
        
        // Start polling if processing is active (as backup to WebSocket)
        if (status.isProcessing) {
          startPolling();
        }
      };
      
      initializeProcessing();
    } else {
      // Clear all data when user logs out
      setStatus({
        isProcessing: false,
        currentProcess: null,
        progress: [],
        totalAccounts: 0,
        processedAccounts: 0,
        successfulAccounts: 0,
        failedAccounts: 0,
        successRate: 0,
        elapsedTime: 0,
        currentBatch: 0,
        totalBatches: 0,
        currentGame: null,
        startTime: null
      });
      setResults({
        results: [],
        summary: {
          total: 0,
          successful: 0,
          failed: 0,
          totalScore: 0,
          averageScore: 0,
          successRate: 0
        }
      });
      setMultiGameStatus({});
      setTerminalLogs([]);
      setError(null);
      stopPolling();
      cleanupWebSocket();
    }

    return () => {
      stopPolling();
    };
  }, [
    isAuthenticated, 
    fetchStatus, 
    initializeWebSocket, 
    startPolling, 
    stopPolling,
    cleanupWebSocket,
    status.isProcessing
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopPolling();
      cleanupWebSocket();
    };
  }, [stopPolling, cleanupWebSocket]);

  return {
    // State
    status,
    results,
    multiGameStatus,
    terminalLogs,
    webSocketState,
    loading: loading || operationLoading,
    error,
    
    // Core operations
    startProcessing,
    stopProcessing,
    startMultiGameProcessing,
    stopMultiGameProcessing,
    resetProcessing,
    
    // Terminal operations
    addLog,
    clearLogs,
    
    // Data fetching
    fetchStatus,
    fetchProgress,
    fetchSummary,
    
    // Utility functions
    getProcessingStats,
    getRealTimeProgress,
    getBatchProgress,
    clearError,
    refetch: fetchStatus,
    
    // Derived data
    isProcessing: status.isProcessing,
    currentProcess: status.currentProcess,
    progress: status.progress,
    currentGame: status.currentGame,
    
    // User context
    isAuthenticated,
    userId: user?._id,
  };
};
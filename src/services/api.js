// // src/services/api.js
// import axios from "axios";

// export const API_BASE_URL = import.meta.env.VITE_API_URL;

// // Create a single axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL + "/api",
//   timeout: 30000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Auth API
// export const authAPI = {
//   register: (userData) => api.post("/user/register", userData),
//   login: (credentials) => api.post("/user/login", credentials),
//   logout: () => api.get("/user/logout"),
//   getProfile: () => api.get("/user/me"),
//   updateProfile: (userData) => api.put("/user/profile/update", userData),
//   updatePassword: (passwordData) =>
//     api.put("/user/password/update", passwordData),
//   forgotPassword: (email) => api.post("/user/password/forgot", { email }),
//   resetPassword: (token, passwords) =>
//     api.put(`/user/password/reset/${token}`, passwords),
// };

// // Admin API
// export const adminAPI = {
//   getAllUsers: () => api.get("/user/admin/users"),
//   getUser: (id) => api.get(`/user/admin/user/${id}`),
//   updateUserRole: (id, userData) => api.put(`/user/admin/user/${id}`, userData),
//   deleteUser: (id) => api.delete(`/user/admin/user/${id}`),
// };

// // Accounts API - Updated for User Isolation
// export const accountsAPI = {
//   // Get all accounts for current user
//   getAll: () => api.get("/accounts"),
//   // Get account statistics for current user
//   getStats: () => api.get("/accounts/stats"),
//   // Create account for current user
//   create: (accountData) => api.post("/accounts", accountData),
//   // Create bulk accounts for current user
//   createBulk: (accountsData) =>
//     api.post("/accounts/bulk", { accounts: accountsData }),
//   // Update account for current user
//   update: (username, updates) => api.put(`/accounts/${username}`, updates),
//   // Delete account for current user
//   delete: (username) => api.delete(`/accounts/${username}`),
//   // Delete all accounts for current user
//   deleteAll: () => api.delete("/accounts/delete-all"),
//   // Get accounts by game for current user
//   getByGame: (game) => api.get(`/accounts/game/${game}`),
//   // Get unprocessed accounts for current user
//   getUnprocessed: (game = "all") =>
//     api.get(`/accounts/unprocessed?game=${game}`),
//   // Reset game accounts for current user
//   resetGame: (game) => api.post(`/accounts/reset/${game}`),
//   // Get accounts summary by game for current user
//   getSummary: () => api.get("/accounts/summary"),
// };

// // PROCESSING APIs for different types - UPDATED WITH ALL REQUIRED ENDPOINTS
// export const processingAPI = {
//   // Regular wheel spin
//   start: (options = {}) => api.post("/wheel-spin/start", options),
//   stop: () => api.post("/wheel-spin/stop"),
//   getStatus: () => api.get("/processing/status"),
//   getProgress: () => api.get("/processing/progress"),

//   // Pothli/Theli claim
//   startClaim: (options = {}) => api.post("/theli-claim/claim/start", options),
//   stopClaim: () => api.post("/theli-claim/claim/stop"),
//   getClaimStatus: () => api.get("/theli-claim/claim/status"),
//   getClaimProgress: () => api.get("/theli-claim/claim/progress"),

//   // Cashback
//   startCashback: (options = {}) => api.post("/cashback/start", options),
//   stopCashback: () => api.post("/cashback/stop"),
//   getCashbackStatus: () => api.get("/cashback/status"),

//   // Super Roulette
//   startRoulette: (options = {}) => api.post("/roulette/start", options),
//   stopRoulette: () => api.post("/roulette/stop"),
//   getRouletteStatus: () => api.get("/roulette/status"),
//   getRouletteProgress: () => api.get("/roulette/progress"),

//   // Weekend Wheel Spin
//   startWeekendWheel: (options = {}) =>
//     api.post("/weekend-wheel/start", options),
//   stopWeekendWheel: () => api.post("/weekend-wheel/stop"),
//   getWeekendWheelStatus: () => api.get("/weekend-wheel/status"),
//   getWeekendWheelProgress: () => api.get("/weekend-wheel/progress"),

//   // Multi-game processing
//   startMultiGame: (games, options = {}) =>
//     api.post("/processing/multi-game/start-real", { games, ...options }),
//   getSummary: () => api.get("/processing/multi-game/summary"),
//   getComprehensiveSummary: () =>
//     api.get("/processing/multi-game/summary-comprehensive"),
//   validateAccounts: (game = "all") =>
//     api.post("/processing/accounts/validate", { game }),
//   getProcessingOptions: () => api.get("/processing/accounts/options"),
//   getStatsByType: () => api.get("/processing/stats-type"),
// };

// // Results API - Updated for User Isolation
// export const resultsAPI = {
//   // Get all results for current user
//   getAll: () => api.get("/results"),
//   // Get results summary for current user
//   getSummary: () => api.get("/results/summary"),
//   // Export results for current user
//   export: () => api.get("/results/export"),
//   // Clear results for current user
//   clear: () => api.delete("/results"),
//   // Get user-specific results with pagination
//   getUserResults: (limit = 10, page = 1) =>
//     api.get(`/results/user?limit=${limit}&page=${page}`),
//   // Get latest results for current user
//   getLatest: () => api.get("/results/latest"),
//   // Get processing history
//   getHistory: (page = 1, limit = 10) =>
//     api.get(`/processing/history?page=${page}&limit=${limit}`),
//   // Clear processing history
//   clearHistory: () => api.delete("/processing/history"),
//   // Get processing statistics
//   getStatistics: () => api.get("/processing/statistics"),
// };

// // System API
// export const systemAPI = {
//   health: () => api.get("/system/health"),
//   config: () => api.get("/system/config"),
// };

// // Games API - Updated for User Isolation
// export const gamesAPI = {
//   // Get available games from user's accounts
//   getAvailable: () => api.get("/processing/multi-game/available"),
//   // Get game statistics for current user
//   getStats: () => api.get("/processing/multi-game/stats"),
//   // Reset game progress for current user
//   reset: (game) => api.post(`/processing/multi-game/reset/${game}`),
//   // Get game-wise account summary for current user
//   getGameSummary: () => api.get("/processing/multi-game/summary"),
// };

// // User-specific API for profile and settings
// export const userAPI = {
//   // Get user dashboard data
//   getDashboard: () => api.get("/user/dashboard"),
//   // Get user activity log
//   getActivity: (limit = 10) => api.get(`/user/activity?limit=${limit}`),
//   // Get user settings
//   getSettings: () => api.get("/user/settings"),
//   // Update user settings
//   updateSettings: (settings) => api.put("/user/settings", settings),
// };

// // Multi-game processing API
// export const multiGameAPI = {
//   // Process multiple games sequentially
//   processMultiple: (gameAccountsMap, options = {}) =>
//     api.post("/processing/multi-game/start-real", {
//       gameAccountsMap,
//       ...options,
//     }),
//   // Stop multi-game processing
//   stopMultiGame: () => api.post("/processing/stop"),
//   // Get multi-game processing status
//   getStatus: () => api.get("/processing/status"),
// };

// // Batch operations API
// export const batchAPI = {
//   // Import accounts from file
//   importAccounts: (fileData, options = {}) =>
//     api.post("/batch/import", { fileData, ...options }),
//   // Export accounts to file
//   exportAccounts: (format = "json") =>
//     api.get(`/batch/export?format=${format}`),
//   // Batch update accounts
//   batchUpdate: (updates, filters = {}) =>
//     api.put("/batch/update", { updates, filters }),
// };

// // Analytics API for user data
// export const analyticsAPI = {
//   // Get processing analytics for current user
//   getProcessingAnalytics: (period = "7d") =>
//     api.get(`/analytics/processing?period=${period}`),
//   // Get account performance for current user
//   getAccountPerformance: () => api.get("/analytics/performance"),
//   // Get success rate trends for current user
//   getSuccessTrends: (period = "30d") =>
//     api.get(`/analytics/trends?period=${period}`),
//   // Get processing stats by type
//   getStatsByType: () => api.get("/processing/stats-type"),
// };

// // Production-Ready WebSocket Service
// class WebSocketService {
//   constructor() {
//     this.socket = null;
//     this.listeners = new Map();
//     this.reconnectAttempts = 0;
//     this.maxReconnectAttempts = 5;
//     this.reconnectDelay = 1000;
//     this.isConnecting = false;
//     this.isAuthenticated = false;
//     this.queuedMessages = [];
//     this.connectionPromise = null;
//     this.heartbeatInterval = null;
//     this.lastHeartbeat = null;
//   }

//   async connect() {
//     if (this.isConnecting) {
//       return this.connectionPromise;
//     }

//     if (this.socket?.readyState === WebSocket.OPEN) {
//       return Promise.resolve();
//     }

//     this.isConnecting = true;

//     this.connectionPromise = new Promise((resolve, reject) => {
//       try {
//         // Use environment-specific WebSocket URL
//         const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
//         const wsUrl =
//           process.env.NODE_ENV === "production"
//             ? import.meta.env.VITE_WS_URL ||
//               "wss://bot-backend-0xef.onrender.com/ws"
//             : `${protocol}//localhost:3000/ws`;

//         console.log("🔌 Connecting to WebSocket:", wsUrl);
//         this.socket = new WebSocket(wsUrl);

//         this.socket.onopen = () => {
//           console.log("✅ WebSocket connected successfully");
//           this.isConnecting = false;
//           this.reconnectAttempts = 0;
//           this.notifyListeners("connected", { status: "connected" });

//           // Start heartbeat
//           this.startHeartbeat();

//           // Authenticate immediately and flush queued messages
//           this.authenticate();
//           this.flushQueuedMessages();
//           resolve();
//         };

//         this.socket.onmessage = (event) => {
//           try {
//             const data = JSON.parse(event.data);

//             // Handle heartbeat/pong
//             if (data.type === "ping") {
//               this.send({ type: "pong" });
//               return;
//             }

//             if (data.type === "authenticated") {
//               this.isAuthenticated = true;
//               console.log("🔐 WebSocket authentication successful");
//               this.notifyListeners("authenticated", data);
//             }

//             this.notifyListeners(data.type, data);
//           } catch (error) {
//             console.error("❌ Error parsing WebSocket message:", error);
//           }
//         };

//         this.socket.onclose = (event) => {
//           console.log("🔌 WebSocket disconnected:", event.code, event.reason);
//           this.cleanup();
//           this.notifyListeners("disconnected", {
//             code: event.code,
//             reason: event.reason,
//           });

//           if (event.code !== 1000) {
//             this.attemptReconnect();
//           }
//         };

//         this.socket.onerror = (error) => {
//           console.error("❌ WebSocket error:", error);
//           this.cleanup();
//           this.notifyListeners("error", {
//             error: "WebSocket connection failed",
//           });
//         };
//       } catch (error) {
//         console.error("❌ WebSocket connection failed:", error);
//         this.cleanup();
//         reject(error);
//       }
//     });

//     return this.connectionPromise;
//   }

//   startHeartbeat() {
//     // Clear existing heartbeat
//     if (this.heartbeatInterval) {
//       clearInterval(this.heartbeatInterval);
//     }

//     // Send heartbeat every 25 seconds
//     this.heartbeatInterval = setInterval(() => {
//       if (this.socket?.readyState === WebSocket.OPEN) {
//         this.send({ type: "ping" });
//         this.lastHeartbeat = Date.now();
//       }
//     }, 25000);
//   }

//   authenticate() {
//     const token = localStorage.getItem("token");
//     if (token && this.socket?.readyState === WebSocket.OPEN) {
//       console.log("🔐 Authenticating WebSocket...");
//       this.send({ type: "authenticate", token });
//     } else if (token) {
//       // Queue authentication for when socket is ready
//       this.queuedMessages.push({ type: "authenticate", token });
//     }
//   }

//   flushQueuedMessages() {
//     while (
//       this.queuedMessages.length > 0 &&
//       this.socket?.readyState === WebSocket.OPEN
//     ) {
//       const message = this.queuedMessages.shift();
//       this.send(message);
//     }
//   }

//   send(message) {
//     if (this.socket && this.socket.readyState === WebSocket.OPEN) {
//       try {
//         this.socket.send(JSON.stringify(message));
//         return true;
//       } catch (error) {
//         console.error("❌ Error sending WebSocket message:", error);
//         return false;
//       }
//     } else {
//       // Queue message and attempt reconnect
//       this.queuedMessages.push(message);
//       if (!this.isConnecting) {
//         this.connect();
//       }
//       return false;
//     }
//   }

//   subscribe(type, callback) {
//     if (!this.listeners.has(type)) {
//       this.listeners.set(type, new Set());
//     }
//     this.listeners.get(type).add(callback);

//     return () => this.unsubscribe(type, callback);
//   }

//   unsubscribe(type, callback) {
//     const typeListeners = this.listeners.get(type);
//     if (typeListeners) {
//       typeListeners.delete(callback);
//       if (typeListeners.size === 0) {
//         this.listeners.delete(type);
//       }
//     }
//   }

//   notifyListeners(type, data) {
//     const typeListeners = this.listeners.get(type);
//     if (typeListeners) {
//       typeListeners.forEach((callback) => {
//         try {
//           callback(data);
//         } catch (error) {
//           console.error("Error in WebSocket listener:", error);
//         }
//       });
//     }
//   }

//   attemptReconnect() {
//     if (this.reconnectAttempts < this.maxReconnectAttempts) {
//       this.reconnectAttempts++;
//       const delay = Math.min(
//         this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1),
//         30000
//       );

//       console.log(
//         `🔄 Reconnecting in ${delay}ms... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
//       );

//       setTimeout(() => this.connect(), delay);
//     } else {
//       console.error("❌ Max reconnection attempts reached");
//       this.notifyListeners("reconnection_failed");
//     }
//   }

//   cleanup() {
//     if (this.heartbeatInterval) {
//       clearInterval(this.heartbeatInterval);
//       this.heartbeatInterval = null;
//     }
//     this.isConnecting = false;
//     this.isAuthenticated = false;
//   }

//   disconnect() {
//     this.cleanup();
//     if (this.socket) {
//       this.socket.close(1000, "Normal closure");
//       this.socket = null;
//     }
//     this.listeners.clear();
//     this.queuedMessages = [];
//     this.reconnectAttempts = 0;
//     this.connectionPromise = null;
//   }

//   getConnectionState() {
//     if (!this.socket) return "DISCONNECTED";

//     switch (this.socket.readyState) {
//       case WebSocket.CONNECTING:
//         return "CONNECTING";
//       case WebSocket.OPEN:
//         return this.isAuthenticated ? "AUTHENTICATED" : "CONNECTED";
//       case WebSocket.CLOSING:
//         return "CLOSING";
//       case WebSocket.CLOSED:
//         return "DISCONNECTED";
//       default:
//         return "UNKNOWN";
//     }
//   }
// }

// // Create and export WebSocket service instance
// export const webSocketService = new WebSocketService();

// // Add authentication header to all requests
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Enhanced response interceptor with better error handling
// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     // Network errors
//     if (!error.response) {
//       console.error("Network error:", error.message);
//       const networkError = new Error(
//         "Network error. Please check your internet connection and try again."
//       );
//       networkError.isNetworkError = true;
//       networkError.code = "NETWORK_ERROR";
//       return Promise.reject(networkError);
//     }

//     // Authentication errors
//     if (error.response?.status === 401) {
//       console.warn("Authentication failed, redirecting to login...");
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");

//       if (window.location.pathname !== "/login" && !error.config._retry) {
//         sessionStorage.setItem("redirectUrl", window.location.pathname);
//         window.location.href = "/login";
//       }

//       const authError = new Error(
//         "Your session has expired. Please login again."
//       );
//       authError.isAuthError = true;
//       authError.code = "AUTH_EXPIRED";
//       return Promise.reject(authError);
//     }

//     // Rate limiting
//     if (error.response?.status === 429) {
//       const rateLimitError = new Error(
//         "Too many requests. Please wait a moment and try again."
//       );
//       rateLimitError.isRateLimit = true;
//       rateLimitError.code = "RATE_LIMIT";
//       rateLimitError.retryAfter = error.response.headers["retry-after"];
//       return Promise.reject(rateLimitError);
//     }

//     // Server errors
//     if (error.response?.status >= 500) {
//       console.error("Server error:", error.response.data);
//       const serverError = new Error("Server error. Please try again later.");
//       serverError.isServerError = true;
//       serverError.code = "SERVER_ERROR";
//       serverError.details = error.response.data;
//       return Promise.reject(serverError);
//     }

//     // Validation errors (400)
//     if (error.response?.status === 400) {
//       const validationError = new Error(
//         error.response.data?.error || "Invalid request"
//       );
//       validationError.isValidationError = true;
//       validationError.code = "VALIDATION_ERROR";
//       validationError.details = error.response.data;
//       return Promise.reject(validationError);
//     }

//     // Not found errors (404)
//     if (error.response?.status === 404) {
//       const notFoundError = new Error(
//         error.response.data?.error || "Resource not found"
//       );
//       notFoundError.isNotFound = true;
//       notFoundError.code = "NOT_FOUND";
//       return Promise.reject(notFoundError);
//     }

//     // Forbidden errors (403)
//     if (error.response?.status === 403) {
//       const forbiddenError = new Error(
//         error.response.data?.error || "Access forbidden"
//       );
//       forbiddenError.isForbidden = true;
//       forbiddenError.code = "FORBIDDEN";
//       return Promise.reject(forbiddenError);
//     }

//     // Default error handling
//     const defaultError = new Error(
//       error.response.data?.error || "An unexpected error occurred"
//     );
//     defaultError.code = "UNKNOWN_ERROR";
//     defaultError.details = error.response.data;
//     return Promise.reject(defaultError);
//   }
// );

// // Enhanced retry logic with exponential backoff
// const MAX_RETRIES = 3;
// const BASE_DELAY = 1000;

// api.interceptors.response.use(undefined, async (error) => {
//   const config = error.config;

//   if (!config || config.__retryCount >= MAX_RETRIES) {
//     return Promise.reject(error);
//   }

//   const shouldRetry =
//     error.code === "NETWORK_ERROR" ||
//     error.isNetworkError ||
//     (error.response && error.response.status >= 500) ||
//     error.code === "ECONNABORTED";

//   if (shouldRetry) {
//     config.__retryCount = config.__retryCount || 0;

//     if (config.__retryCount < MAX_RETRIES) {
//       config.__retryCount += 1;

//       const delay = BASE_DELAY * Math.pow(2, config.__retryCount - 1);

//       console.log(
//         `🔄 Retrying request (${config.__retryCount}/${MAX_RETRIES}) after ${delay}ms...`
//       );

//       await new Promise((resolve) => setTimeout(resolve, delay));

//       config._retry = true;

//       return api(config);
//     }
//   }

//   return Promise.reject(error);
// });

// // Request logger for development
// if (import.meta.env.DEV) {
//   api.interceptors.request.use(
//     (config) => {
//       console.log(
//         `🚀 ${config.method?.toUpperCase()} ${config.url}`,
//         config.data || ""
//       );
//       return config;
//     },
//     (error) => {
//       console.error("❌ Request error:", error);
//       return Promise.reject(error);
//     }
//   );

//   api.interceptors.response.use(
//     (response) => {
//       console.log(
//         `✅ ${response.config.method?.toUpperCase()} ${response.config.url}`,
//         response.data
//       );
//       return response;
//     },
//     (error) => {
//       console.error(
//         `❌ ${error.config?.method?.toUpperCase()} ${error.config?.url}:`,
//         error.message
//       );
//       return Promise.reject(error);
//     }
//   );
// }

// // Utility functions for API
// export const apiUtils = {
//   createCancelToken: () => axios.CancelToken.source(),
//   isCancel: (error) => axios.isCancel(error),
//   getErrorMessage: (error) => {
//     if (error.isNetworkError)
//       return "Network error. Please check your connection.";
//     if (error.isAuthError) return "Authentication failed. Please login again.";
//     if (error.isRateLimit)
//       return "Too many requests. Please wait and try again.";
//     if (error.isServerError) return "Server error. Please try again later.";
//     if (error.isValidationError) return error.message;
//     if (error.isNotFound) return error.message;
//     if (error.isForbidden) return error.message;

//     return error.message || "An unexpected error occurred";
//   },
//   getErrorDetails: (error) => {
//     return {
//       message: error.message,
//       code: error.code,
//       isNetworkError: error.isNetworkError,
//       isAuthError: error.isAuthError,
//       isRateLimit: error.isRateLimit,
//       isServerError: error.isServerError,
//       isValidationError: error.isValidationError,
//       isNotFound: error.isNotFound,
//       isForbidden: error.isForbidden,
//       details: error.details,
//       config: error.config,
//     };
//   },
// };

// // Enhanced WebSocket initialization with proper error handling
// const initializeWebSocket = async () => {
//   const token = localStorage.getItem("token");
//   if (token && !webSocketService.socket) {
//     try {
//       await webSocketService.connect();
//     } catch (error) {
//       console.error("Failed to initialize WebSocket:", error);
//     }
//   }
// };

// // Initialize WebSocket when app starts
// if (typeof window !== "undefined") {
//   // Initial connection
//   setTimeout(initializeWebSocket, 1000);

//   // Reconnect when token changes
//   const originalSetItem = localStorage.setItem;
//   localStorage.setItem = function (key, value) {
//     originalSetItem.apply(this, arguments);
//     if (key === "token" && value) {
//       setTimeout(initializeWebSocket, 100);
//     } else if (key === "token" && !value) {
//       // Token removed - disconnect
//       webSocketService.disconnect();
//     }
//   };
// }

// export default api;




// src/services/api.js
import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL;

// Create a single axios instance
const api = axios.create({
  baseURL: API_BASE_URL + "/api",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth API
export const authAPI = {
  register: (userData) => api.post("/user/register", userData),
  login: (credentials) => api.post("/user/login", credentials),
  logout: () => api.get("/user/logout"),
  getProfile: () => api.get("/user/me"),
  updateProfile: (userData) => api.put("/user/profile/update", userData),
  updatePassword: (passwordData) =>
    api.put("/user/password/update", passwordData),
  forgotPassword: (email) => api.post("/user/password/forgot", { email }),
  resetPassword: (token, passwords) =>
    api.put(`/user/password/reset/${token}`, passwords),
};

// Admin API - Updated with approval routes
export const adminAPI = {
  getAllUsers: () => api.get("/user/admin/users"),
  getPendingUsers: () => api.get("/user/admin/users/pending"),
  getUser: (id) => api.get(`/user/admin/user/${id}`),
  updateUserRole: (id, userData) => api.put(`/user/admin/user/${id}`, userData),
  deleteUser: (id) => api.delete(`/user/admin/user/${id}`),
  approveUser: (id) => api.put(`/user/admin/user/${id}/approve`),
  rejectUser: (id) => api.delete(`/user/admin/user/${id}/reject`),
};

// Accounts API - Updated for User Isolation
export const accountsAPI = {
  // Get all accounts for current user
  getAll: () => api.get("/accounts"),
  // Get account statistics for current user
  getStats: () => api.get("/accounts/stats"),
  // Create account for current user
  create: (accountData) => api.post("/accounts", accountData),
  // Create bulk accounts for current user
  createBulk: (accountsData) =>
    api.post("/accounts/bulk", { accounts: accountsData }),
  // Update account for current user
  update: (username, updates) => api.put(`/accounts/${username}`, updates),
  // Delete account for current user
  delete: (username) => api.delete(`/accounts/${username}`),
  // Delete all accounts for current user
  deleteAll: () => api.delete("/accounts/delete-all"),
  // Get accounts by game for current user
  getByGame: (game) => api.get(`/accounts/game/${game}`),
  // Get unprocessed accounts for current user
  getUnprocessed: (game = "all") =>
    api.get(`/accounts/unprocessed?game=${game}`),
  // Reset game accounts for current user
  resetGame: (game) => api.post(`/accounts/reset/${game}`),
  // Get accounts summary by game for current user
  getSummary: () => api.get("/accounts/summary"),
};

// PROCESSING APIs for different types - UPDATED WITH ALL REQUIRED ENDPOINTS
export const processingAPI = {
  // Regular wheel spin
  start: (options = {}) => api.post("/wheel-spin/start", options),
  stop: () => api.post("/wheel-spin/stop"),
  getStatus: () => api.get("/processing/status"),
  getProgress: () => api.get("/processing/progress"),

  // Pothli/Theli claim
  startClaim: (options = {}) => api.post("/theli-claim/claim/start", options),
  stopClaim: () => api.post("/theli-claim/claim/stop"),
  getClaimStatus: () => api.get("/theli-claim/claim/status"),
  getClaimProgress: () => api.get("/theli-claim/claim/progress"),

  // Cashback
  startCashback: (options = {}) => api.post("/cashback/start", options),
  stopCashback: () => api.post("/cashback/stop"),
  getCashbackStatus: () => api.get("/cashback/status"),

  // Super Roulette
  startRoulette: (options = {}) => api.post("/roulette/start", options),
  stopRoulette: () => api.post("/roulette/stop"),
  getRouletteStatus: () => api.get("/roulette/status"),
  getRouletteProgress: () => api.get("/roulette/progress"),

  // Weekend Wheel Spin
  startWeekendWheel: (options = {}) =>
    api.post("/weekend-wheel/start", options),
  stopWeekendWheel: () => api.post("/weekend-wheel/stop"),
  getWeekendWheelStatus: () => api.get("/weekend-wheel/status"),
  getWeekendWheelProgress: () => api.get("/weekend-wheel/progress"),

  // Multi-game processing
  startMultiGame: (games, options = {}) =>
    api.post("/processing/multi-game/start-real", { games, ...options }),
  getSummary: () => api.get("/processing/multi-game/summary"),
  getComprehensiveSummary: () =>
    api.get("/processing/multi-game/summary-comprehensive"),
  validateAccounts: (game = "all") =>
    api.post("/processing/accounts/validate", { game }),
  getProcessingOptions: () => api.get("/processing/accounts/options"),
  getStatsByType: () => api.get("/processing/stats-type"),
};

// Results API - Updated for User Isolation
export const resultsAPI = {
  // Get all results for current user
  getAll: () => api.get("/results"),
  // Get results summary for current user
  getSummary: () => api.get("/results/summary"),
  // Export results for current user
  export: () => api.get("/results/export"),
  // Clear results for current user
  clear: () => api.delete("/results"),
  // Get user-specific results with pagination
  getUserResults: (limit = 10, page = 1) =>
    api.get(`/results/user?limit=${limit}&page=${page}`),
  // Get latest results for current user
  getLatest: () => api.get("/results/latest"),
  // Get processing history
  getHistory: (page = 1, limit = 10) =>
    api.get(`/processing/history?page=${page}&limit=${limit}`),
  // Clear processing history
  clearHistory: () => api.delete("/processing/history"),
  // Get processing statistics
  getStatistics: () => api.get("/processing/statistics"),
};

// System API
export const systemAPI = {
  health: () => api.get("/system/health"),
  config: () => api.get("/system/config"),
};

// Games API - Updated for User Isolation
export const gamesAPI = {
  // Get available games from user's accounts
  getAvailable: () => api.get("/processing/multi-game/available"),
  // Get game statistics for current user
  getStats: () => api.get("/processing/multi-game/stats"),
  // Reset game progress for current user
  reset: (game) => api.post(`/processing/multi-game/reset/${game}`),
  // Get game-wise account summary for current user
  getGameSummary: () => api.get("/processing/multi-game/summary"),
};

// User-specific API for profile and settings
export const userAPI = {
  // Get user dashboard data
  getDashboard: () => api.get("/user/dashboard"),
  // Get user activity log
  getActivity: (limit = 10) => api.get(`/user/activity?limit=${limit}`),
  // Get user settings
  getSettings: () => api.get("/user/settings"),
  // Update user settings
  updateSettings: (settings) => api.put("/user/settings", settings),
};

// Multi-game processing API
export const multiGameAPI = {
  // Process multiple games sequentially
  processMultiple: (gameAccountsMap, options = {}) =>
    api.post("/processing/multi-game/start-real", {
      gameAccountsMap,
      ...options,
    }),
  // Stop multi-game processing
  stopMultiGame: () => api.post("/processing/stop"),
  // Get multi-game processing status
  getStatus: () => api.get("/processing/status"),
};

// Batch operations API
export const batchAPI = {
  // Import accounts from file
  importAccounts: (fileData, options = {}) =>
    api.post("/batch/import", { fileData, ...options }),
  // Export accounts to file
  exportAccounts: (format = "json") =>
    api.get(`/batch/export?format=${format}`),
  // Batch update accounts
  batchUpdate: (updates, filters = {}) =>
    api.put("/batch/update", { updates, filters }),
};

// Analytics API for user data
export const analyticsAPI = {
  // Get processing analytics for current user
  getProcessingAnalytics: (period = "7d") =>
    api.get(`/analytics/processing?period=${period}`),
  // Get account performance for current user
  getAccountPerformance: () => api.get("/analytics/performance"),
  // Get success rate trends for current user
  getSuccessTrends: (period = "30d") =>
    api.get(`/analytics/trends?period=${period}`),
  // Get processing stats by type
  getStatsByType: () => api.get("/processing/stats-type"),
};

// Production-Ready WebSocket Service
class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
    this.isConnecting = false;
    this.isAuthenticated = false;
    this.queuedMessages = [];
    this.connectionPromise = null;
    this.heartbeatInterval = null;
    this.lastHeartbeat = null;
  }

  async connect() {
    if (this.isConnecting) {
      return this.connectionPromise;
    }

    if (this.socket?.readyState === WebSocket.OPEN) {
      return Promise.resolve();
    }

    this.isConnecting = true;

    this.connectionPromise = new Promise((resolve, reject) => {
      try {
        // Use environment-specific WebSocket URL
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsUrl =
          process.env.NODE_ENV === "production"
            ? import.meta.env.VITE_WS_URL ||
              "wss://bot-backend-0xef.onrender.com/ws"
            : `${protocol}//localhost:3000/ws`;

        console.log("🔌 Connecting to WebSocket:", wsUrl);
        this.socket = new WebSocket(wsUrl);

        this.socket.onopen = () => {
          console.log("✅ WebSocket connected successfully");
          this.isConnecting = false;
          this.reconnectAttempts = 0;
          this.notifyListeners("connected", { status: "connected" });

          // Start heartbeat
          this.startHeartbeat();

          // Authenticate immediately and flush queued messages
          this.authenticate();
          this.flushQueuedMessages();
          resolve();
        };

        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);

            // Handle heartbeat/pong
            if (data.type === "ping") {
              this.send({ type: "pong" });
              return;
            }

            if (data.type === "authenticated") {
              this.isAuthenticated = true;
              console.log("🔐 WebSocket authentication successful");
              this.notifyListeners("authenticated", data);
            }

            this.notifyListeners(data.type, data);
          } catch (error) {
            console.error("❌ Error parsing WebSocket message:", error);
          }
        };

        this.socket.onclose = (event) => {
          console.log("🔌 WebSocket disconnected:", event.code, event.reason);
          this.cleanup();
          this.notifyListeners("disconnected", {
            code: event.code,
            reason: event.reason,
          });

          if (event.code !== 1000) {
            this.attemptReconnect();
          }
        };

        this.socket.onerror = (error) => {
          console.error("❌ WebSocket error:", error);
          this.cleanup();
          this.notifyListeners("error", {
            error: "WebSocket connection failed",
          });
        };
      } catch (error) {
        console.error("❌ WebSocket connection failed:", error);
        this.cleanup();
        reject(error);
      }
    });

    return this.connectionPromise;
  }

  startHeartbeat() {
    // Clear existing heartbeat
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }

    // Send heartbeat every 25 seconds
    this.heartbeatInterval = setInterval(() => {
      if (this.socket?.readyState === WebSocket.OPEN) {
        this.send({ type: "ping" });
        this.lastHeartbeat = Date.now();
      }
    }, 25000);
  }

  authenticate() {
    const token = localStorage.getItem("token");
    if (token && this.socket?.readyState === WebSocket.OPEN) {
      console.log("🔐 Authenticating WebSocket...");
      this.send({ type: "authenticate", token });
    } else if (token) {
      // Queue authentication for when socket is ready
      this.queuedMessages.push({ type: "authenticate", token });
    }
  }

  flushQueuedMessages() {
    while (
      this.queuedMessages.length > 0 &&
      this.socket?.readyState === WebSocket.OPEN
    ) {
      const message = this.queuedMessages.shift();
      this.send(message);
    }
  }

  send(message) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify(message));
        return true;
      } catch (error) {
        console.error("❌ Error sending WebSocket message:", error);
        return false;
      }
    } else {
      // Queue message and attempt reconnect
      this.queuedMessages.push(message);
      if (!this.isConnecting) {
        this.connect();
      }
      return false;
    }
  }

  subscribe(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type).add(callback);

    return () => this.unsubscribe(type, callback);
  }

  unsubscribe(type, callback) {
    const typeListeners = this.listeners.get(type);
    if (typeListeners) {
      typeListeners.delete(callback);
      if (typeListeners.size === 0) {
        this.listeners.delete(type);
      }
    }
  }

  notifyListeners(type, data) {
    const typeListeners = this.listeners.get(type);
    if (typeListeners) {
      typeListeners.forEach((callback) => {
        try {
          callback(data);
        } catch (error) {
          console.error("Error in WebSocket listener:", error);
        }
      });
    }
  }

  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.min(
        this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1),
        30000
      );

      console.log(
        `🔄 Reconnecting in ${delay}ms... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );

      setTimeout(() => this.connect(), delay);
    } else {
      console.error("❌ Max reconnection attempts reached");
      this.notifyListeners("reconnection_failed");
    }
  }

  cleanup() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
    this.isConnecting = false;
    this.isAuthenticated = false;
  }

  disconnect() {
    this.cleanup();
    if (this.socket) {
      this.socket.close(1000, "Normal closure");
      this.socket = null;
    }
    this.listeners.clear();
    this.queuedMessages = [];
    this.reconnectAttempts = 0;
    this.connectionPromise = null;
  }

  getConnectionState() {
    if (!this.socket) return "DISCONNECTED";

    switch (this.socket.readyState) {
      case WebSocket.CONNECTING:
        return "CONNECTING";
      case WebSocket.OPEN:
        return this.isAuthenticated ? "AUTHENTICATED" : "CONNECTED";
      case WebSocket.CLOSING:
        return "CLOSING";
      case WebSocket.CLOSED:
        return "DISCONNECTED";
      default:
        return "UNKNOWN";
    }
  }
}

// Create and export WebSocket service instance
export const webSocketService = new WebSocketService();

// Add authentication header to all requests

// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    
    // Add validation to prevent "Bearer undefined"
    if (token && token !== "undefined" && token !== "null" && token.trim() !== "") {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Setting valid Authorization header');
    } else {
      console.warn('❌ Invalid token found, skipping Authorization header');
      // Remove any existing Authorization header to avoid "Bearer undefined"
      delete config.headers.Authorization;
      
      // Clear invalid token from localStorage
      if (token && (token === "undefined" || token === "null")) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        console.log('🧹 Cleared invalid token from localStorage');
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Enhanced response interceptor with better error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Network errors
    if (!error.response) {
      console.error("Network error:", error.message);
      const networkError = new Error(
        "Network error. Please check your internet connection and try again."
      );
      networkError.isNetworkError = true;
      networkError.code = "NETWORK_ERROR";
      return Promise.reject(networkError);
    }

    // Authentication errors
    if (error.response?.status === 401) {
      console.warn("Authentication failed, redirecting to login...");
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/login" && !error.config._retry) {
        sessionStorage.setItem("redirectUrl", window.location.pathname);
        window.location.href = "/login";
      }

      const authError = new Error(
        "Your session has expired. Please login again."
      );
      authError.isAuthError = true;
      authError.code = "AUTH_EXPIRED";
      return Promise.reject(authError);
    }

    // Rate limiting
    if (error.response?.status === 429) {
      const rateLimitError = new Error(
        "Too many requests. Please wait a moment and try again."
      );
      rateLimitError.isRateLimit = true;
      rateLimitError.code = "RATE_LIMIT";
      rateLimitError.retryAfter = error.response.headers["retry-after"];
      return Promise.reject(rateLimitError);
    }

    // Server errors
    if (error.response?.status >= 500) {
      console.error("Server error:", error.response.data);
      const serverError = new Error("Server error. Please try again later.");
      serverError.isServerError = true;
      serverError.code = "SERVER_ERROR";
      serverError.details = error.response.data;
      return Promise.reject(serverError);
    }

    // Validation errors (400)
    if (error.response?.status === 400) {
      const validationError = new Error(
        error.response.data?.error || "Invalid request"
      );
      validationError.isValidationError = true;
      validationError.code = "VALIDATION_ERROR";
      validationError.details = error.response.data;
      return Promise.reject(validationError);
    }

    // Not found errors (404)
    if (error.response?.status === 404) {
      const notFoundError = new Error(
        error.response.data?.error || "Resource not found"
      );
      notFoundError.isNotFound = true;
      notFoundError.code = "NOT_FOUND";
      return Promise.reject(notFoundError);
    }

    // Forbidden errors (403)
    if (error.response?.status === 403) {
      const forbiddenError = new Error(
        error.response.data?.error || "Access forbidden"
      );
      forbiddenError.isForbidden = true;
      forbiddenError.code = "FORBIDDEN";
      return Promise.reject(forbiddenError);
    }

    // Default error handling
    const defaultError = new Error(
      error.response.data?.error || "An unexpected error occurred"
    );
    defaultError.code = "UNKNOWN_ERROR";
    defaultError.details = error.response.data;
    return Promise.reject(defaultError);
  }
);

// Enhanced retry logic with exponential backoff
const MAX_RETRIES = 3;
const BASE_DELAY = 1000;

api.interceptors.response.use(undefined, async (error) => {
  const config = error.config;

  if (!config || config.__retryCount >= MAX_RETRIES) {
    return Promise.reject(error);
  }

  const shouldRetry =
    error.code === "NETWORK_ERROR" ||
    error.isNetworkError ||
    (error.response && error.response.status >= 500) ||
    error.code === "ECONNABORTED";

  if (shouldRetry) {
    config.__retryCount = config.__retryCount || 0;

    if (config.__retryCount < MAX_RETRIES) {
      config.__retryCount += 1;

      const delay = BASE_DELAY * Math.pow(2, config.__retryCount - 1);

      console.log(
        `🔄 Retrying request (${config.__retryCount}/${MAX_RETRIES}) after ${delay}ms...`
      );

      await new Promise((resolve) => setTimeout(resolve, delay));

      config._retry = true;

      return api(config);
    }
  }

  return Promise.reject(error);
});

// Request logger for development
if (import.meta.env.DEV) {
  api.interceptors.request.use(
    (config) => {
      console.log(
        `🚀 ${config.method?.toUpperCase()} ${config.url}`,
        config.data || ""
      );
      return config;
    },
    (error) => {
      console.error("❌ Request error:", error);
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      console.log(
        `✅ ${response.config.method?.toUpperCase()} ${response.config.url}`,
        response.data
      );
      return response;
    },
    (error) => {
      console.error(
        `❌ ${error.config?.method?.toUpperCase()} ${error.config?.url}:`,
        error.message
      );
      return Promise.reject(error);
    }
  );
}

// Utility functions for API
export const apiUtils = {
  createCancelToken: () => axios.CancelToken.source(),
  isCancel: (error) => axios.isCancel(error),
  getErrorMessage: (error) => {
    if (error.isNetworkError)
      return "Network error. Please check your connection.";
    if (error.isAuthError) return "Authentication failed. Please login again.";
    if (error.isRateLimit)
      return "Too many requests. Please wait and try again.";
    if (error.isServerError) return "Server error. Please try again later.";
    if (error.isValidationError) return error.message;
    if (error.isNotFound) return error.message;
    if (error.isForbidden) return error.message;

    return error.message || "An unexpected error occurred";
  },
  getErrorDetails: (error) => {
    return {
      message: error.message,
      code: error.code,
      isNetworkError: error.isNetworkError,
      isAuthError: error.isAuthError,
      isRateLimit: error.isRateLimit,
      isServerError: error.isServerError,
      isValidationError: error.isValidationError,
      isNotFound: error.isNotFound,
      isForbidden: error.isForbidden,
      details: error.details,
      config: error.config,
    };
  },
};

// Enhanced WebSocket initialization with proper error handling
const initializeWebSocket = async () => {
  const token = localStorage.getItem("token");
  if (token && !webSocketService.socket) {
    try {
      await webSocketService.connect();
    } catch (error) {
      console.error("Failed to initialize WebSocket:", error);
    }
  }
};

// Initialize WebSocket when app starts
if (typeof window !== "undefined") {
  // Initial connection
  setTimeout(initializeWebSocket, 1000);

  // Reconnect when token changes
  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function (key, value) {
    originalSetItem.apply(this, arguments);
    if (key === "token" && value) {
      setTimeout(initializeWebSocket, 100);
    } else if (key === "token" && !value) {
      // Token removed - disconnect
      webSocketService.disconnect();
    }
  };
}

export default api;
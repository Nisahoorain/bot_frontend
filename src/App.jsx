




import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { webSocketService } from './services/api';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import LoadingSpinner from './components/Layout/LoadingSpinner';

// Pages
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Processing from './pages/Processing';
import Results from './pages/Results';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAuthenticated, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Main Layout Component with WebSocket Management
const MainLayout = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    // Connect to WebSocket when user is authenticated
    if (isAuthenticated && user) {
      console.log('🔄 Connecting WebSocket for user:', user.email);
      webSocketService.connect();
    } else {
      // Disconnect WebSocket when user logs out
      console.log('🔌 Disconnecting WebSocket - user not authenticated');
      webSocketService.disconnect();
    }

    // Cleanup on unmount
    return () => {
      console.log('🧹 Cleaning up WebSocket connection');
      webSocketService.disconnect();
    };
  }, [isAuthenticated, user]);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// WebSocket Status Indicator Component
const WebSocketStatus = () => {
  const [status, setStatus] = React.useState('disconnected');
  const { isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (!isAuthenticated) {
      setStatus('disconnected');
      return;
    }

    // Subscribe to WebSocket status updates
    const unsubscribeConnected = webSocketService.subscribe('connected', () => {
      setStatus('connected');
    });

    const unsubscribeDisconnected = webSocketService.subscribe('disconnected', () => {
      setStatus('disconnected');
    });

    const unsubscribeError = webSocketService.subscribe('error', () => {
      setStatus('error');
    });

    return () => {
      unsubscribeConnected();
      unsubscribeDisconnected();
      unsubscribeError();
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          text: 'Live',
          color: 'bg-green-500',
          tooltip: 'Real-time updates connected'
        };
      case 'error':
        return {
          text: 'Offline',
          color: 'bg-red-500',
          tooltip: 'Connection error - real-time updates unavailable'
        };
      case 'disconnected':
      default:
        return {
          text: 'Connecting...',
          color: 'bg-yellow-500',
          tooltip: 'Connecting to real-time updates...'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div 
      className="fixed bottom-4 right-4 flex items-center space-x-2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg shadow-lg z-50"
      title={config.tooltip}
    >
      <div className={`w-2 h-2 rounded-full animate-pulse ${config.color}`}></div>
      <span>{config.text}</span>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          {/* WebSocket Status Indicator */}
          <WebSocketStatus />
          
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes with Main Layout */}
            <Route path="/" element={
              <ProtectedRoute>
                <MainLayout>
                  <Dashboard />
                </MainLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/accounts" element={
              <ProtectedRoute>
                <MainLayout>
                  <Accounts />
                </MainLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/processing" element={
              <ProtectedRoute>
                <MainLayout>
                  <Processing />
                </MainLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/results" element={
              <ProtectedRoute>
                <MainLayout>
                  <Results />
                </MainLayout>
              </ProtectedRoute>
            } />

            {/* Admin Only Routes */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}>
                <MainLayout>
                  <AdminDashboard />
                </MainLayout>
              </ProtectedRoute>
            } />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
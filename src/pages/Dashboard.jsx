// import React from 'react';
// import { useAccounts } from '../hooks/useAccounts';
// import { useProcessing } from '../hooks/useProcessing';
// import { useResults } from '../hooks/useResults';
// import { 
//   Users, 
//   PlayCircle, 
//   CheckCircle, 
//   TrendingUp,
//   AlertTriangle,
//   Clock
// } from 'lucide-react';
// import StatsCard from '../components/Common/StatsCard';
// import ControlPanel from '../components/Processing/ControlPanel';
// import LoadingSpinner from '../components/Layout/LoadingSpinner';

// const Dashboard = () => {
//   const { stats: accountStats, loading: accountsLoading } = useAccounts();
//   const { status, startProcessing, stopProcessing, loading: processingLoading } = useProcessing();
//   const { results, loading: resultsLoading } = useResults();

//   if (accountsLoading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <LoadingSpinner size="lg" text="Loading dashboard..." />
//       </div>
//     );
//   }

//   const { isProcessing, processedAccounts, totalAccounts, successRate } = status;
//   const { summary: resultsSummary } = results;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//         <p className="text-gray-600 mt-1">Monitor and control your MilkyWay bot operations</p>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard
//           title="Total Accounts"
//           value={accountStats?.total || 0}
//           icon={Users}
//           color="blue"
//         />
//         <StatsCard
//           title="Processed Today"
//           value={accountStats?.processed || 0}
//           subtitle={`${accountStats?.successRate?.toFixed(1) || 0}% success`}
//           icon={CheckCircle}
//           color="green"
//         />
//         <StatsCard
//           title="Total Score"
//           value={resultsSummary?.totalScore || 0}
//           subtitle={`Avg: ${resultsSummary?.averageScore?.toFixed(1) || 0}`}
//           icon={TrendingUp}
//           color="purple"
//         />
//         <StatsCard
//           title="Active Processing"
//           value={isProcessing ? 'Running' : 'Stopped'}
//           icon={isProcessing ? PlayCircle : Clock}
//           color={isProcessing ? 'green' : 'yellow'}
//         />
//       </div>

//       {/* Control Panel */}
//       <ControlPanel
//         status={status}
//         onStart={startProcessing}
//         onStop={stopProcessing}
//         loading={processingLoading}
//       />

//       {/* Processing Progress */}
//       {isProcessing && (
//         <div className="card p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-4">Current Progress</h3>
//           <div className="space-y-4">
//             <div className="flex justify-between text-sm">
//               <span className="text-gray-600">Progress</span>
//               <span className="font-medium">{processedAccounts}/{totalAccounts} ({successRate.toFixed(1)}% success)</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-4">
//               <div 
//                 className="bg-green-600 h-4 rounded-full transition-all duration-300"
//                 style={{ width: `${(processedAccounts / totalAccounts) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Recent Activity */}
//       <div className="card p-6">
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
//         <div className="space-y-3">
//           {results.results.slice(0, 5).map((result, index) => (
//             <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
//               <div className="flex items-center space-x-3">
//                 <div className={`w-2 h-2 rounded-full ${result.success ? 'bg-green-500' : 'bg-red-500'}`}></div>
//                 <span className="text-sm font-medium text-gray-900">{result.username}</span>
//               </div>
//               <div className="text-sm text-gray-600">
//                 {result.success ? `+${result.score} points` : result.message}
//               </div>
//             </div>
//           ))}
//           {results.results.length === 0 && (
//             <div className="text-center text-gray-500 py-4">
//               No recent activity
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAccounts } from '../hooks/useAccounts';
import { useProcessing } from '../hooks/useProcessing';
import { useResults } from '../hooks/useResults';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  PlayCircle, 
  CheckCircle, 
  TrendingUp,
  AlertTriangle,
  Clock,
  GamepadIcon,
  BarChart3,
  Zap,
  RefreshCw,
  AlertCircle,
  Crown
} from 'lucide-react';
import StatsCard from '../components/Common/StatsCard';
import ControlPanel from '../components/Processing/ControlPanel';
import LoadingSpinner from '../components/Layout/LoadingSpinner';

const Dashboard = () => {
  const { 
    stats: accountStats, 
    gameStats,
    availableGames,
    loading: accountsLoading,
    fetchAccounts,
    fetchStats 
  } = useAccounts();
  
  const { 
    status, 
    results,
    multiGameStatus,
    startProcessing, 
    stopProcessing, 
    startMultiGameProcessing,
    getProcessingStats,
    getBatchProgress,
    loading: processingLoading,
    error: processingError 
  } = useProcessing();
  
  const { 
    results: latestResults, 
    loading: resultsLoading 
  } = useResults();
  
  const { user, isAuthenticated } = useAuth();
  
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Refresh all dashboard data
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        fetchAccounts(),
        fetchStats()
      ]);
    } catch (error) {
      console.error('Error refreshing dashboard:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Get processing statistics
  const processingStats = getProcessingStats();
  const batchProgress = getBatchProgress();

  // Get top performing games
  const getTopGames = () => {
    if (!gameStats || Object.keys(gameStats).length === 0) {
      return [];
    }

    return Object.entries(gameStats)
      .filter(([_, stats]) => stats.processed > 0)
      .sort(([_, a], [__, b]) => b.successRate - a.successRate)
      .slice(0, 3);
  };

  // Get recent activity with better formatting
  const getRecentActivity = () => {
    const results = latestResults.results || [];
    return results
      .slice(0, 8)
      .map(result => ({
        ...result,
        timestamp: result.timestamp || new Date().toISOString(),
        displayTime: formatTimeAgo(result.timestamp)
      }));
  };

  // Format time ago helper
  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Just now';
    
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  // Get performance metrics
  const getPerformanceMetrics = () => {
    const { 
      totalAccounts, 
      processedAccounts, 
      successfulAccounts,
      successRate 
    } = accountStats || {};

    return {
      completionRate: totalAccounts > 0 ? (processedAccounts / totalAccounts) * 100 : 0,
      successRate: successRate || 0,
      efficiency: processedAccounts > 0 ? successfulAccounts / processedAccounts : 0
    };
  };

  const performance = getPerformanceMetrics();
  const topGames = getTopGames();
  const recentActivity = getRecentActivity();

  if (accountsLoading && !accountStats) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading your dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-blue-100 mt-2">
              {isAuthenticated 
                ? "Here's an overview of your accounts and processing performance"
                : "Please login to access your dashboard"
              }
            </p>
          </div>
          
          {isAuthenticated && (
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="mt-4 lg:mt-0 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200"
            >
              <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          )}
        </div>
      </div>

      {!isAuthenticated ? (
        <div className="card p-8 text-center">
          <AlertCircle className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Authentication Required</h3>
          <p className="text-gray-600 mb-6">
            Please login to view your personalized dashboard and manage your accounts.
          </p>
        </div>
      ) : (
        <>
          {/* Processing Error Alert */}
          {processingError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                <span className="text-red-800">{processingError}</span>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Accounts"
              value={accountStats?.total || 0}
              subtitle={`${availableGames.length} games`}
              icon={Users}
              color="blue"
            />
            <StatsCard
              title="Processed"
              value={accountStats?.processed || 0}
              subtitle={`${performance.completionRate.toFixed(1)}% completion`}
              icon={CheckCircle}
              color="green"
            />
            <StatsCard
              title="Success Rate"
              value={`${performance.successRate.toFixed(1)}%`}
              subtitle={`${accountStats?.successful || 0} successful`}
              icon={TrendingUp}
              color="purple"
            />
            <StatsCard
              title="Total Score"
              value={accountStats?.totalScore || 0}
              subtitle={`Avg: ${accountStats?.averageScore?.toFixed(1) || 0}`}
              icon={Crown}
              color="yellow"
            />
          </div>

          {/* Control Panel */}
          <ControlPanel
            status={status}
            onStart={startProcessing}
            onStop={stopProcessing}
            onStartMultiGame={startMultiGameProcessing}
            loading={processingLoading}
            availableGames={availableGames}
            error={processingError}
          />

          {/* Processing Progress */}
          {status.isProcessing && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Current Progress</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock size={16} />
                  <span>{processingStats.elapsedTime}s elapsed</span>
                  {processingStats.estimatedTimeRemaining > 0 && (
                    <>
                      <span>•</span>
                      <span>~{processingStats.estimatedTimeRemaining}s remaining</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="space-y-4">
                {/* Main Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      Overall Progress ({status.currentGame ? `${status.currentGame} • ` : ''}Batch {batchProgress.currentBatch}/{batchProgress.totalBatches})
                    </span>
                    <span className="font-medium">
                      {processingStats.processedAccounts}/{processingStats.totalAccounts} 
                      ({processingStats.successRate.toFixed(1)}% success)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-green-600 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${processingStats.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Batch Progress */}
                {batchProgress.hasBatches && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Batch Progress</span>
                      <span className="font-medium">
                        {batchProgress.currentBatch}/{batchProgress.totalBatches} 
                        ({batchProgress.batchProgress.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${batchProgress.batchProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="font-semibold text-blue-700">{processingStats.successfulAccounts}</div>
                    <div className="text-blue-600 text-xs">Successful</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="font-semibold text-red-700">{processingStats.failedAccounts}</div>
                    <div className="text-red-600 text-xs">Failed</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="font-semibold text-yellow-700">{processingStats.pendingAccounts}</div>
                    <div className="text-yellow-600 text-xs">Pending</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="font-semibold text-green-700">{processingStats.successRate.toFixed(1)}%</div>
                    <div className="text-green-600 text-xs">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Performance Metrics & Top Games */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Performing Games */}
            <div className="card p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Crown className="mr-2 text-yellow-500" />
                Top Performing Games
              </h3>
              <div className="space-y-3">
                {topGames.length > 0 ? (
                  topGames.map(([game, stats]) => (
                    <div key={game} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <GamepadIcon size={20} className="text-gray-400" />
                        <span className="font-medium text-gray-900 capitalize">{game}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{stats.successRate.toFixed(1)}%</div>
                        <div className="text-sm text-gray-600">
                          {stats.successful}/{stats.processed} accounts
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-4">
                    <BarChart3 className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                    <p>No game performance data yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="card p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Zap className="mr-2 text-blue-500" />
                Performance Metrics
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="font-medium">{performance.completionRate.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${performance.completionRate}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Success Rate</span>
                    <span className="font-medium">{performance.successRate.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${performance.successRate}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Processing Efficiency</span>
                    <span className="font-medium">{(performance.efficiency * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${performance.efficiency * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
              <span className="text-sm text-gray-600">
                {recentActivity.length} activities
              </span>
            </div>
            
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((result, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${result.success ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{result.username}</div>
                        <div className="text-xs text-gray-500 capitalize">{result.game}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${result.success ? 'text-green-600' : 'text-red-600'}`}>
                        {result.success ? `+${result.score} points` : 'Failed'}
                      </div>
                      <div className="text-xs text-gray-500">{result.displayTime}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Clock className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                  <p>No recent activity</p>
                  <p className="text-sm">Start processing to see activity here</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
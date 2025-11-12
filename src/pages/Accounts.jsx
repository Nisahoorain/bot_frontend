// import React, { useState } from 'react';
// import { Plus, Users, Download, Trash2 } from 'lucide-react';
// import { useAccounts } from '../hooks/useAccounts';
// import AccountList from '../components/Accounts/AccountList';
// import AddAccountModal from '../components/Accounts/AddAccountModal';
// import BulkAddModal from '../components/Accounts/BulkAddModal';
// import StatsCard from '../components/Common/StatsCard';
// import LoadingSpinner from '../components/Layout/LoadingSpinner';

// const Accounts = () => {
//   const { 
//     accounts, 
//     stats, 
//     loading, 
//     error,
//     addAccount, 
//     addBulkAccounts, 
//     deleteAccount 
//   } = useAccounts();
  
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showBulkModal, setShowBulkModal] = useState(false);
//   const [deleteLoading, setDeleteLoading] = useState(false);
//   const [deleteAllLoading, setDeleteAllLoading] = useState(false);

//   const handleDeleteAccount = async (username) => {
//     setDeleteLoading(true);
//     await deleteAccount(username);
//     setDeleteLoading(false);
//   };

//   const handleDeleteAllAccounts = async () => {
//     if (!window.confirm('Are you sure you want to delete ALL accounts? This action cannot be undone.')) {
//       return;
//     }

//     setDeleteAllLoading(true);
//     try {
//       const response = await fetch('http://localhost:3000/api/accounts/delete-all', {
//         method: 'DELETE',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete accounts');
//       }

//       const result = await response.json();
//       alert(`Successfully deleted ${result.deletedCount} accounts!`);
//       window.location.reload();
      
//     } catch (err) {
//       alert(`Error deleting accounts: ${err.message}`);
//       console.error('Error deleting accounts:', err);
//     } finally {
//       setDeleteAllLoading(false);
//     }
//   };

//   const handleAddAccount = async (accountData) => {
//     return await addAccount(accountData);
//   };

//   const handleAddBulkAccounts = async (accountsData) => {
//     return await addBulkAccounts(accountsData);
//   };

//   if (loading && accounts.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <LoadingSpinner size="lg" text="Loading accounts..." />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Account Management</h1>
//           <p className="text-gray-600 mt-1">Manage your MilkyWay game accounts</p>
//         </div>
//         <div className="flex space-x-3">
//           {/* Delete All Accounts Button */}
//           {accounts.length > 0 && (
//             <button
//               onClick={handleDeleteAllAccounts}
//               disabled={deleteAllLoading}
//               className="btn-danger flex items-center space-x-2"
//             >
//               <Trash2 size={16} />
//               <span>{deleteAllLoading ? 'Deleting...' : 'Delete All'}</span>
//             </button>
//           )}
//           <button
//             onClick={() => setShowBulkModal(true)}
//             className="btn-primary flex items-center space-x-2"
//           >
//             <Download size={16} />
//             <span>Bulk Add</span>
//           </button>
//           <button
//             onClick={() => setShowAddModal(true)}
//             className="btn-success flex items-center space-x-2"
//           >
//             <Plus size={16} />
//             <span>Add Account</span>
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards */}
//       {stats && (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <StatsCard
//             title="Total Accounts"
//             value={stats.total}
//             icon={Users}
//             color="blue"
//           />
//           <StatsCard
//             title="Processed"
//             value={stats.processed}
//             subtitle={`${stats.successRate.toFixed(1)}% success`}
//             icon={Users}
//             color="green"
//           />
//           <StatsCard
//             title="Successful"
//             value={stats.successful}
//             icon={Users}
//             color="purple"
//           />
//           <StatsCard
//             title="Total Score"
//             value={stats.totalScore}
//             subtitle={`Avg: ${stats.averageScore.toFixed(1)}`}
//             icon={Users}
//             color="yellow"
//           />
//         </div>
//       )}

//       {/* Account List */}
//       <AccountList
//         accounts={accounts}
//         onDelete={handleDeleteAccount}
//         loading={deleteLoading}
//       />

//       {/* Modals */}
//       <AddAccountModal
//         isOpen={showAddModal}
//         onClose={() => setShowAddModal(false)}
//         onAdd={handleAddAccount}
//         loading={loading}
//       />

//       <BulkAddModal
//         isOpen={showBulkModal}
//         onClose={() => setShowBulkModal(false)}
//         onAddBulk={handleAddBulkAccounts}
//         loading={loading}
//       />
//     </div>
//   );
// };

// export default Accounts;

// src/pages/Accounts.jsx
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Users, 
  Download, 
  Trash2, 
  Filter, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  TrendingUp,
  AlertCircle,
  GamepadIcon
} from 'lucide-react';
import { useAccounts } from '../hooks/useAccounts';
import AccountList from '../components/Accounts/AccountList';
import AddAccountModal from '../components/Accounts/AddAccountModal';
import BulkAddModal from '../components/Accounts/BulkAddModal';
import StatsCard from '../components/Common/StatsCard';
import LoadingSpinner from '../components/Layout/LoadingSpinner';
import { useAuth } from '../contexts/AuthContext';

const Accounts = () => {
  const { 
    accounts, 
    stats, 
    gameStats,
    availableGames,
    loading, 
    error,
    addAccount, 
    addBulkAccounts, 
    deleteAccount,
    deleteAllAccounts,
    resetGameAccounts,
    getAccountsByGame,
    getFilteredAccounts,
    clearError,
    fetchAccounts,
    fetchStats
  } = useAccounts();
  
  const { user, isAuthenticated } = useAuth();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [selectedGame, setSelectedGame] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [operationLoading, setOperationLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Show success message temporarily
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Handle account deletion
  const handleDeleteAccount = async (username) => {
    if (!window.confirm(`Are you sure you want to delete account "${username}"?`)) {
      return;
    }

    setOperationLoading(true);
    const result = await deleteAccount(username);
    setOperationLoading(false);

    if (result.success) {
      showSuccess(`Account "${username}" deleted successfully`);
    } else {
      alert(`Failed to delete account: ${result.error}`);
    }
  };

  // Handle delete all accounts
  const handleDeleteAllAccounts = async () => {
    if (!window.confirm(
      `Are you sure you want to delete ALL ${accounts.length} accounts? This action cannot be undone and will remove all your account data.`
    )) {
      return;
    }

    setOperationLoading(true);
    const result = await deleteAllAccounts();
    setOperationLoading(false);

    if (result.success) {
      showSuccess(result.message || 'All accounts deleted successfully');
    } else {
      alert(`Failed to delete accounts: ${result.error}`);
    }
  };

  // Handle reset game accounts
  const handleResetGameAccounts = async (game) => {
    const gameName = game === 'all' ? 'all games' : game;
    if (!window.confirm(
      `Are you sure you want to reset accounts for ${gameName}? This will mark all accounts as unprocessed.`
    )) {
      return;
    }

    setOperationLoading(true);
    const result = await resetGameAccounts(game);
    setOperationLoading(false);

    if (result.success) {
      showSuccess(result.message || `${gameName} accounts reset successfully`);
    } else {
      alert(`Failed to reset accounts: ${result.error}`);
    }
  };

  // Handle add account
  const handleAddAccount = async (accountData) => {
    const result = await addAccount(accountData);
    if (result.success) {
      setShowAddModal(false);
      showSuccess('Account added successfully');
    }
    return result;
  };

  // Handle bulk add accounts
  const handleAddBulkAccounts = async (accountsData) => {
    const result = await addBulkAccounts(accountsData);
    if (result.success) {
      setShowBulkModal(false);
      showSuccess(result.message || `${accountsData.length} accounts added successfully`);
    }
    return result;
  };

  // Handle game filter change
  const handleGameFilter = (game) => {
    setSelectedGame(game);
  };

  // Handle status filter change
  const handleStatusFilter = (status) => {
    setStatusFilter(status);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedGame('all');
    setStatusFilter('all');
    setSearchTerm('');
  };

  // Get filtered accounts based on current filters
  const filteredAccounts = getFilteredAccounts({
    game: selectedGame,
    status: statusFilter,
    search: searchTerm
  });

  // Get stats for the current filter
  const getFilteredStats = () => {
    if (selectedGame === 'all' && statusFilter === 'all' && !searchTerm) {
      return stats;
    }

    const filtered = filteredAccounts;
    const total = filtered.length;
    const processed = filtered.filter(acc => acc.processed).length;
    const successful = filtered.filter(acc => acc.success).length;
    const totalScore = filtered.reduce((sum, acc) => sum + (acc.score || 0), 0);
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
  };

  const filteredStats = getFilteredStats();

  // Refresh data
  const handleRefresh = async () => {
    await Promise.all([fetchAccounts(), fetchStats()]);
    showSuccess('Data refreshed successfully');
  };

  // Clear error when component unmounts or filters change
  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  if (loading && accounts.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading your accounts..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Account Management</h1>
          <p className="text-gray-600 mt-1">
            {user?.name ? `Welcome, ${user.name}! ` : ''}
            Manage your game accounts
            {selectedGame !== 'all' && (
              <span className="ml-2 text-blue-600 font-medium">(Filtered: {selectedGame})</span>
            )}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="btn-secondary flex items-center space-x-2"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>

          {/* Delete All Button - Only show if user has accounts */}
          {accounts.length > 0 && (
            <button
              onClick={handleDeleteAllAccounts}
              disabled={operationLoading}
              className="btn-danger flex items-center space-x-2"
            >
              <Trash2 size={16} />
              <span>{operationLoading ? 'Deleting...' : 'Delete All'}</span>
            </button>
          )}

          {/* Bulk Add Button */}
          <button
            onClick={() => setShowBulkModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Download size={16} />
            <span>Bulk Add</span>
          </button>

          {/* Add Account Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-success flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Account</span>
          </button>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span className="text-green-800">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
              <span className="text-red-800">{error}</span>
            </div>
            <button
              onClick={clearError}
              className="text-red-600 hover:text-red-800"
            >
              <XCircle size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {filteredStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Accounts"
            value={filteredStats.total}
            subtitle={`${filteredStats.pending} pending`}
            icon={Users}
            color="blue"
          />
          <StatsCard
            title="Processed"
            value={filteredStats.processed}
            subtitle={`${filteredStats.successRate.toFixed(1)}% success rate`}
            icon={CheckCircle}
            color="green"
          />
          <StatsCard
            title="Successful"
            value={filteredStats.successful}
            subtitle={`${filteredStats.failed} failed`}
            icon={TrendingUp}
            color="purple"
          />
          <StatsCard
            title="Total Score"
            value={filteredStats.totalScore}
            subtitle={`Avg: ${filteredStats.averageScore.toFixed(1)}`}
            icon={GamepadIcon}
            color="yellow"
          />
        </div>
      )}

      {/* Filters Section */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <Filter size={20} className="mr-2 text-gray-400" />
            Filter Accounts
          </h3>
          
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            {/* Game Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Game:</span>
              <select
                value={selectedGame}
                onChange={(e) => handleGameFilter(e.target.value)}
                className="input-field text-sm"
              >
                <option value="all">All Games</option>
                {availableGames.map(game => (
                  <option key={game} value={game}>
                    {game.charAt(0).toUpperCase() + game.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="input-field text-sm"
              >
                <option value="all">All Status</option>
                <option value="processed">Processed</option>
                <option value="unprocessed">Unprocessed</option>
                <option value="success">Successful</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {/* Search Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Search:</span>
              <input
                type="text"
                placeholder="Search usernames..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field text-sm"
              />
            </div>

            {/* Clear Filters */}
            {(selectedGame !== 'all' || statusFilter !== 'all' || searchTerm) && (
              <button
                onClick={handleClearFilters}
                className="btn-secondary text-sm"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Summary */}
        {(selectedGame !== 'all' || statusFilter !== 'all' || searchTerm) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedGame !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                Game: {selectedGame}
              </span>
            )}
            {statusFilter !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                Status: {statusFilter}
              </span>
            )}
            {searchTerm && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                Search: "{searchTerm}"
              </span>
            )}
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
              Showing {filteredAccounts.length} of {accounts.length} accounts
            </span>
          </div>
        )}
      </div>

      {/* Game Actions - Show when a specific game is selected */}
      {selectedGame !== 'all' && accounts.length > 0 && (
        <div className="card p-4 bg-blue-50 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-blue-800">
                {selectedGame.charAt(0).toUpperCase() + selectedGame.slice(1)} Accounts
              </h4>
              <p className="text-sm text-blue-600">
                {filteredAccounts.length} accounts • {filteredStats?.processed || 0} processed
              </p>
            </div>
            <button
              onClick={() => handleResetGameAccounts(selectedGame)}
              disabled={operationLoading}
              className="btn-secondary flex items-center space-x-2 text-sm"
            >
              <RefreshCw size={14} />
              <span>Reset {selectedGame}</span>
            </button>
          </div>
        </div>
      )}

      {/* Account List */}
      <AccountList
        accounts={filteredAccounts}
        onDelete={handleDeleteAccount}
        loading={operationLoading}
        availableGames={availableGames}
        onGameFilter={handleGameFilter}
      />

      {/* Empty State */}
      {accounts.length === 0 && !loading && (
        <div className="card p-12 text-center">
          <Users className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No accounts yet</h3>
          <p className="text-gray-600 mb-6">
            Get started by adding your first game account
          </p>
          <div className="flex justify-center space-x-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-success flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Add Account</span>
            </button>
            <button
              onClick={() => setShowBulkModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Bulk Add</span>
            </button>
          </div>
        </div>
      )}

      {/* No Results State */}
      {accounts.length > 0 && filteredAccounts.length === 0 && (
        <div className="card p-12 text-center">
          <Filter className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No matching accounts</h3>
          <p className="text-gray-600 mb-6">
            No accounts found matching your current filters
          </p>
          <button
            onClick={handleClearFilters}
            className="btn-primary"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Modals */}
      <AddAccountModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddAccount}
        loading={operationLoading}
      />

      <BulkAddModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        onAddBulk={handleAddBulkAccounts}
        loading={operationLoading}
      />
    </div>
  );
};

export default Accounts;
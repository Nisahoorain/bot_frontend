import React from 'react';
import { useState } from 'react';
import { Trash2, Edit, User, Shield, Filter } from 'lucide-react';
import StatusBadge from '../Common/StatusBadge';

const AccountList = ({ accounts, onDelete, loading, availableGames = [], onGameFilter }) => {
  const [selectedGame, setSelectedGame] = useState('all');

  const filteredAccounts = selectedGame === 'all' 
    ? accounts 
    : accounts.filter(acc => acc.game === selectedGame);

  const handleGameFilter = (game) => {
    setSelectedGame(game);
    onGameFilter?.(game);
  };

  if (loading) {
    return (
      <div className="card p-8">
        <div className="text-center text-gray-500">Loading accounts...</div>
      </div>
    );
  }

  if (accounts.length === 0) {
    return (
      <div className="card p-8">
        <div className="text-center text-gray-500">
          <User className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No accounts</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding your first account.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">
          Accounts ({filteredAccounts.length})
          {selectedGame !== 'all' && <span className="text-sm text-gray-600 ml-2">({selectedGame})</span>}
        </h3>
        
        {/* Game Filter */}
        {availableGames.length > 0 && (
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-gray-400" />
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
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Game
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Processing Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAccounts.map((account, index) => (
              <tr key={account.username} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <User className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {account.username}
                      </div>
                      <div className="text-sm text-gray-500">
                        UserID: {account.userid || 'Not set'}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {account.game || 'milkyway'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge 
                    status={account.processed ? 'completed' : 'pending'} 
                    success={account.success} 
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {account.score || 0} points
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {account.processingTime ? `${account.processingTime}ms` : 'Not processed'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => onDelete(account.username)}
                    className="text-red-600 hover:text-red-900 transition-colors duration-200"
                    disabled={loading}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccountList;
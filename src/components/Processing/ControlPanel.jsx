import React, { useState } from 'react';
import { Play, Square, RefreshCw, AlertCircle } from 'lucide-react';

const ControlPanel = ({ 
  status, 
  onStart, 
  onStop, 
  loading, 
  error, 
  availableGames = [],
  processingType = 'regular' // 'regular' or 'claim'
}) => {
  const { isProcessing, processedAccounts, totalAccounts, successRate } = status;
  const [selectedGame, setSelectedGame] = useState('all');
  const [selectedProcessingType, setSelectedProcessingType] = useState(processingType);

  const handleStart = () => {
    onStart(selectedGame, selectedProcessingType);
  };

  const getProcessingTypeLabel = () => {
    return selectedProcessingType === 'claim' ? 'Claim Processing' : 'Regular Processing';
  };

  return (
    <div className="card p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            {getProcessingTypeLabel()} Control
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {isProcessing 
              ? `Processing ${processedAccounts}/${totalAccounts} accounts (${successRate.toFixed(1)}% success)`
              : `Start ${selectedProcessingType === 'claim' ? 'claim' : ''} processing accounts`
            }
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          {/* Processing Type Selection */}
          {!isProcessing && (
            <select
              value={selectedProcessingType}
              onChange={(e) => setSelectedProcessingType(e.target.value)}
              className="input-field sm:w-auto"
            >
              <option value="regular">Regular Processing</option>
              <option value="claim">Claim Processing</option>
            </select>
          )}
          
          {/* Game Selection Dropdown */}
          {!isProcessing && availableGames.length > 0 && (
            <select
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="input-field sm:w-auto"
            >
              <option value="all">All Games</option>
              {availableGames.map(game => (
                <option key={game} value={game}>
                  {game.charAt(0).toUpperCase() + game.slice(1)}
                </option>
              ))}
            </select>
          )}
          
          {error && (
            <div className="flex items-center text-red-600 text-sm">
              <AlertCircle size={16} className="mr-1" />
              {error}
            </div>
          )}
          
          {isProcessing ? (
            <button
              onClick={onStop}
              disabled={loading}
              className="btn-danger flex items-center space-x-2"
            >
              <Square size={16} />
              <span>Stop {getProcessingTypeLabel()}</span>
            </button>
          ) : (
            <button
              onClick={handleStart}
              disabled={loading}
              className="btn-success flex items-center space-x-2"
            >
              <Play size={16} />
              <span>
                Start {getProcessingTypeLabel()} 
                {selectedGame !== 'all' ? ` (${selectedGame})` : ''}
              </span>
            </button>
          )}
        </div>
      </div>
      
      {isProcessing && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(processedAccounts / totalAccounts) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>{processedAccounts} processed</span>
            <span>{totalAccounts - processedAccounts} remaining</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
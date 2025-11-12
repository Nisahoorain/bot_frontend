import React from 'react';
import StatusBadge from '../Common/StatusBadge';

const ProgressGrid = ({ progress, processingType = 'regular' }) => {
  if (progress.length === 0) {
    return (
      <div className="card p-8">
        <div className="text-center text-gray-500">
          No {processingType === 'claim' ? 'claim' : ''} progress data available
        </div>
      </div>
    );
  }

  const getProcessingTypeLabel = () => {
    return processingType === 'claim' ? 'Claim Processing' : 'Regular Processing';
  };

  return (
    <div className="card">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          Real-time {getProcessingTypeLabel()} Progress
        </h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {progress.map((item, index) => (
            <div key={item.username || item.id || index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 truncate">{item.username}</h4>
                <StatusBadge status={item.status} success={item.success} />
              </div>
              <p className="text-sm text-gray-600 mb-2">{item.message}</p>
              {item.score > 0 && (
                <p className="text-sm font-medium text-green-600">+{item.score} points</p>
              )}
              {item.rewards && Object.keys(item.rewards).length > 0 && (
                <div className="text-sm text-blue-600 mt-1">
                  Rewards: {Object.entries(item.rewards).map(([key, value]) => (
                    <span key={key} className="mr-2">{key}: {value}</span>
                  ))}
                </div>
              )}
              {item.startTime && (
                <p className="text-xs text-gray-500 mt-2">
                  Duration: {item.endTime ? `${item.endTime - item.startTime}ms` : 'In progress'}
                </p>
              )}
              {item.processingType && (
                <p className="text-xs text-purple-500 mt-1">
                  Type: {item.processingType}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressGrid;
import React from 'react';

const StatusBadge = ({ status, success, processingType }) => {
  const getStatusConfig = () => {
    if (status === 'processing') {
      return {
        text: 'Processing',
        className: 'bg-yellow-100 text-yellow-800 animate-pulse-slow'
      };
    }
    if (status === 'completed') {
      return success 
        ? { text: 'Success', className: 'bg-green-100 text-green-800' }
        : { text: 'Failed', className: 'bg-red-100 text-red-800' };
    }
    if (status === 'claimed') {
      return {
        text: 'Claimed',
        className: 'bg-blue-100 text-blue-800'
      };
    }
    if (status === 'claim_failed') {
      return {
        text: 'Claim Failed',
        className: 'bg-red-100 text-red-800'
      };
    }
    return {
      text: 'Pending',
      className: 'bg-gray-100 text-gray-800'
    };
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {processingType === 'claim' && (status === 'processing' || status === 'completed') && 'Claim '}
      {config.text}
    </span>
  );
};

export default StatusBadge;
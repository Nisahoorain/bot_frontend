// // src/pages/Processing.jsx
// import React, { useState } from 'react';
// import { useProcessing } from '../hooks/useProcessing';
// import TerminalView from '../components/Processing/TerminalView';
// import LoadingSpinner from '../components/Layout/LoadingSpinner';
// import { Play, Square, Trash2, Download, RefreshCw } from 'lucide-react';

// const Processing = () => {
//   const {
//     status,
//     terminalLogs,
//     loading,
//     error,
//     startProcessing,
//     stopProcessing,
//     clearLogs,
//     isProcessing
//   } = useProcessing();

//   const [currentProcess, setCurrentProcess] = useState(null);

//   const processTypes = [
//     {
//       id: 'cashback',
//       name: 'Cashback Processing',
//       description: 'Process cashback rewards for eligible accounts',
//       startEndpoint: '/api/cashback/start',
//       stopEndpoint: '/api/cashback/stop',
//       color: 'green'
//     },
//     {
//       id: 'pothli',
//       name: 'Pothli/Theli Claim',
//       description: 'Claim Pothli/Theli rewards',
//       startEndpoint: '/api/processing/claim/start',
//       stopEndpoint: '/api/processing/claim/stop',
//       color: 'blue'
//     },
//     {
//       id: 'wheelspin',
//       name: 'Regular Wheel Spin',
//       description: 'Process regular wheel spins',
//       startEndpoint: '/api/processing/start',
//       stopEndpoint: '/api/processing/stop',
//       color: 'purple'
//     },
//     {
//       id: 'weekends-wheelspin',
//       name: 'Weekends Wheel Spin',
//       description: 'Process weekend exclusive wheel spins',
//       startEndpoint: '/api/weekend-wheel/start',
//       stopEndpoint: '/api/weekend-wheel/stop',
//       color: 'orange'
//     },
//     {
//       id: 'superRoulette',
//       name: 'Super Roulette',
//       description: 'Process super roulette games',
//       startEndpoint: '/api/roulette/start',
//       stopEndpoint: '/api/roulette/stop',
//       color: 'red'
//     }
//   ];

//   const handleStartProcess = async (processType) => {
//     setCurrentProcess(processType);
//     const result = await startProcessing(processType);
//     if (!result.success) {
//       setCurrentProcess(null);
//     }
//   };

//   const handleStopProcess = async () => {
//     if (currentProcess) {
//       await stopProcessing(currentProcess);
//       setCurrentProcess(null);
//     }
//   };

//   const getButtonColor = (color) => {
//     const colors = {
//       green: 'bg-green-600 hover:bg-green-700',
//       blue: 'bg-blue-600 hover:bg-blue-700',
//       purple: 'bg-purple-600 hover:bg-purple-700',
//       orange: 'bg-orange-600 hover:bg-orange-700',
//       red: 'bg-red-600 hover:bg-red-700'
//     };
//     return colors[color] || 'bg-gray-600 hover:bg-gray-700';
//   };

//   if (loading && terminalLogs.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <LoadingSpinner size="lg" text="Loading processing status..." />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Processing Terminal</h1>
//         <p className="text-gray-600 mt-1">
//           Real-time processing control with live terminal output
//         </p>
//       </div>

//       {/* Error Alert */}
//       {error && (
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <div className="flex items-center text-red-800">
//             <span className="font-medium">Error:</span>
//             <span className="ml-2">{error}</span>
//           </div>
//         </div>
//       )}

//       {/* Process Control Buttons */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
//         {processTypes.map((process) => (
//           <div key={process.id} className="card p-4">
//             <h3 className="font-medium text-gray-900 mb-2">{process.name}</h3>
//             <p className="text-sm text-gray-600 mb-4">{process.description}</p>
            
//             {isProcessing && currentProcess === process.id ? (
//               <button
//                 onClick={handleStopProcess}
//                 disabled={loading}
//                 className={`w-full btn-danger flex items-center justify-center space-x-2`}
//               >
//                 <Square size={16} />
//                 <span>Stop {process.name}</span>
//               </button>
//             ) : (
//               <button
//                 onClick={() => handleStartProcess(process.id)}
//                 disabled={loading || isProcessing}
//                 className={`w-full text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-200 ${getButtonColor(process.color)} ${(loading || isProcessing) ? 'opacity-50 cursor-not-allowed' : ''}`}
//               >
//                 <Play size={16} />
//                 <span>Start {process.name}</span>
//               </button>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Statistics */}
//       {isProcessing && (
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <div className="card p-4 text-center">
//             <div className="text-2xl font-bold text-gray-900">
//               {status.processedAccounts}
//             </div>
//             <div className="text-sm text-gray-600">Processed</div>
//           </div>
//           <div className="card p-4 text-center">
//             <div className="text-2xl font-bold text-green-600">
//               {status.successfulAccounts}
//             </div>
//             <div className="text-sm text-gray-600">Successful</div>
//           </div>
//           <div className="card p-4 text-center">
//             <div className="text-2xl font-bold text-red-600">
//               {status.failedAccounts}
//             </div>
//             <div className="text-sm text-gray-600">Failed</div>
//           </div>
//           <div className="card p-4 text-center">
//             <div className="text-2xl font-bold text-gray-900">
//               {status.successRate.toFixed(1)}%
//             </div>
//             <div className="text-sm text-gray-600">Success Rate</div>
//           </div>
//         </div>
//       )}

//       {/* Terminal View */}
//       <TerminalView
//         logs={terminalLogs}
//         onClear={clearLogs}
//         onExport={() => {}}
//         isProcessing={isProcessing}
//         currentProcess={currentProcess}
//       />

//       {/* Quick Actions */}
//       <div className="flex justify-between items-center">
//         <div className="text-sm text-gray-600">
//           {isProcessing ? (
//             <span className="text-yellow-600">
//               ⚠️ Processing in progress - {currentProcess}
//             </span>
//           ) : (
//             <span className="text-green-600">
//               ✅ Ready to start processing
//             </span>
//           )}
//         </div>
        
//         <div className="flex space-x-2">
//           <button
//             onClick={clearLogs}
//             disabled={terminalLogs.length === 0}
//             className="btn-secondary text-sm"
//           >
//             Clear Terminal
//           </button>
          
//           {isProcessing && (
//             <button
//               onClick={handleStopProcess}
//               className="btn-danger text-sm"
//             >
//               Stop All Processing
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Processing;



// src/pages/Processing.jsx
import React, { useState, useEffect } from 'react';
import { useProcessing } from '../hooks/useProcessing';
import TerminalView from '../components/Processing/TerminalView';
import LoadingSpinner from '../components/Layout/LoadingSpinner';
import { Play, Square, Trash2, Download, RefreshCw } from 'lucide-react';

const Processing = () => {
  const {
    status,
    terminalLogs,
    loading,
    error,
    startProcessing,
    stopProcessing,
    clearLogs,
    isProcessing,
    currentProcess: hookCurrentProcess
  } = useProcessing();

  const [localCurrentProcess, setLocalCurrentProcess] = useState(null);

  // Sync with hook's state
  useEffect(() => {
    setLocalCurrentProcess(hookCurrentProcess);
  }, [hookCurrentProcess]);

  const processTypes = [
    {
      id: 'cashback',
      name: 'Cashback Processing',
      description: 'Process cashback rewards for eligible accounts',
      startEndpoint: '/api/cashback/start',
      stopEndpoint: '/api/cashback/stop',
      color: 'green'
    },
    {
      id: 'pothli',
      name: 'Pothli/Theli Claim',
      description: 'Claim Pothli/Theli rewards',
      startEndpoint: '/api/processing/claim/start',
      stopEndpoint: '/api/processing/claim/stop',
      color: 'blue'
    },
    {
      id: 'wheelspin',
      name: 'Regular Wheel Spin',
      description: 'Process regular wheel spins',
      startEndpoint: '/api/processing/start',
      stopEndpoint: '/api/processing/stop',
      color: 'purple'
    },
    {
      id: 'weekends-wheelspin',
      name: 'Weekends Wheel Spin',
      description: 'Process weekend exclusive wheel spins',
      startEndpoint: '/api/weekend-wheel/start',
      stopEndpoint: '/api/weekend-wheel/stop',
      color: 'orange'
    },
    {
      id: 'superRoulette',
      name: 'Super Roulette',
      description: 'Process super roulette games',
      startEndpoint: '/api/roulette/start',
      stopEndpoint: '/api/roulette/stop',
      color: 'red'
    }
  ];

  const handleStartProcess = async (processId) => {
    const result = await startProcessing(processId);
    if (!result.success) {
      setLocalCurrentProcess(null);
    }
  };

  const handleStopProcess = async () => {
    if (localCurrentProcess) {
      await stopProcessing(localCurrentProcess);
    }
  };

  const handleStopSpecificProcess = async (processId) => {
    await stopProcessing(processId);
  };

  const getButtonColor = (color) => {
    const colors = {
      green: 'bg-green-600 hover:bg-green-700',
      blue: 'bg-blue-600 hover:bg-blue-700',
      purple: 'bg-purple-600 hover:bg-purple-700',
      orange: 'bg-orange-600 hover:bg-orange-700',
      red: 'bg-red-600 hover:bg-red-700'
    };
    return colors[color] || 'bg-gray-600 hover:bg-gray-700';
  };

  // SIMPLIFIED: Show stop button if this process is the current process, regardless of isProcessing
  const shouldShowStopButton = (processId) => {
    return localCurrentProcess === processId;
  };

  // Check if any process is running
  const isAnyProcessRunning = localCurrentProcess !== null;

  if (loading && terminalLogs.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading processing status..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Processing Terminal</h1>
        <p className="text-gray-600 mt-1">
          Real-time processing control with live terminal output
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center text-red-800">
            <span className="font-medium">Error:</span>
            <span className="ml-2">{error}</span>
          </div>
        </div>
      )}

      {/* Debug Info - Remove in production */}
      {/* <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm">
        <div className="font-medium text-yellow-800">Debug Info:</div>
        <div>isProcessing: {isProcessing ? 'true' : 'false'}</div>
        <div>localCurrentProcess: {localCurrentProcess || 'null'}</div>
        <div>hookCurrentProcess: {hookCurrentProcess || 'null'}</div>
        <div>loading: {loading ? 'true' : 'false'}</div>
      </div> */}

      {/* Process Control Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {processTypes.map((process) => {
          const showStopButton = shouldShowStopButton(process.id);
          
          return (
            <div key={process.id} className="card p-4">
              <h3 className="font-medium text-gray-900 mb-2">{process.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{process.description}</p>
              
              {showStopButton ? (
                <button
                  onClick={() => handleStopSpecificProcess(process.id)}
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Square size={16} />
                  <span>Stop {process.name}</span>
                </button>
              ) : (
                <button
                  onClick={() => handleStartProcess(process.id)}
                  disabled={loading || isAnyProcessRunning}
                  className={`w-full text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-200 ${getButtonColor(process.color)} ${(loading || isAnyProcessRunning) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Play size={16} />
                  <span>Start {process.name}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Statistics - Show if any process is running */}
      {isAnyProcessRunning && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {status.processedAccounts || 0}
            </div>
            <div className="text-sm text-gray-600">Processed</div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {status.successfulAccounts || 0}
            </div>
            <div className="text-sm text-gray-600">Successful</div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {status.failedAccounts || 0}
            </div>
            <div className="text-sm text-gray-600">Failed</div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {status.successRate ? status.successRate.toFixed(1) : '0.0'}%
            </div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      )}

      {/* Terminal View */}
      <TerminalView
        logs={terminalLogs}
        onClear={clearLogs}
        onExport={() => {}}
        isProcessing={isAnyProcessRunning}
        currentProcess={localCurrentProcess}
      />

      {/* Quick Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          {isAnyProcessRunning ? (
            <span className="text-yellow-600">
              ⚠️ Processing in progress - {localCurrentProcess}
            </span>
          ) : (
            <span className="text-green-600">
              ✅ Ready to start processing
            </span>
          )}
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={clearLogs}
            disabled={terminalLogs.length === 0}
            className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Trash2 size={16} className="mr-1" />
            Clear Terminal
          </button>
          
          {isAnyProcessRunning && (
            <button
              onClick={handleStopProcess}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Square size={16} />
              <span>Stop All Processing</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Processing;
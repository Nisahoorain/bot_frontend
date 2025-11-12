// src/components/Processing/TerminalView.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, Trash2, Download, RefreshCw } from 'lucide-react';

const TerminalView = ({ logs, onClear, onExport, isProcessing, onStart, onStop, currentProcess }) => {
  const terminalRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (autoScroll && terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const getLogClass = (type) => {
    switch (type) {
      case 'success': return 'text-green-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-yellow-400';
      case 'info': return 'text-blue-400';
      default: return 'text-gray-300';
    }
  };

  const exportLogs = () => {
    const logText = logs.map(log => 
      `[${log.timestamp}] ${log.message}`
    ).join('\n');
    
    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `terminal-logs-${new Date().toISOString()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      {/* Terminal Header */}
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-gray-300 font-mono text-sm">terminal</span>
          {currentProcess && (
            <span className="text-blue-400 text-sm">[{currentProcess}]</span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onClear}
            disabled={logs.length === 0}
            className="p-1 text-gray-400 hover:text-white disabled:opacity-50"
            title="Clear logs"
          >
            <Trash2 size={16} />
          </button>
          <button
            onClick={exportLogs}
            disabled={logs.length === 0}
            className="p-1 text-gray-400 hover:text-white disabled:opacity-50"
            title="Export logs"
          >
            <Download size={16} />
          </button>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`p-1 ${autoScroll ? 'text-green-400' : 'text-gray-400'} hover:text-white`}
            title={autoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Terminal Content */}
      <div
        ref={terminalRef}
        className="h-96 overflow-y-auto font-mono text-sm p-4 space-y-1"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        {logs.length === 0 ? (
          <div className="text-gray-500 italic">
            No logs yet. Start a process to see real-time updates...
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex">
              <span className="text-gray-500 mr-3 flex-shrink-0">[{log.timestamp}]</span>
              <span className={getLogClass(log.type)}>{log.message}</span>
            </div>
          ))
        )}
        
        {/* Processing indicator */}
        {isProcessing && (
          <div className="flex items-center text-yellow-400">
            <span className="animate-pulse mr-2">●</span>
            <span>Processing... Press Stop button to cancel</span>
          </div>
        )}
      </div>

      {/* Terminal Footer */}
      <div className="bg-gray-800 px-4 py-2 border-t border-gray-700">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>
            {logs.length} log{logs.length !== 1 ? 's' : ''}
            {isProcessing && ' • Processing...'}
          </span>
          <span>Ready</span>
        </div>
      </div>
    </div>
  );
};

export default TerminalView;
import React from 'react';
import { useResults } from '../hooks/useResults';
import ResultsSummary from '../components/Results/ResultsSummary';
import ResultsTable from '../components/Results/ResultsTable';
import LoadingSpinner from '../components/Layout/LoadingSpinner';

const Results = () => {
  const { results, loading, error, clearResults, exportResults } = useResults();

  if (loading && results.results.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading results..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ResultsSummary
        summary={results.summary}
        onExport={exportResults}
        onClear={clearResults}
        loading={loading}
      />

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center text-red-800">
            <span className="font-medium">Error:</span>
            <span className="ml-2">{error}</span>
          </div>
        </div>
      )}

      <ResultsTable
        results={results.results}
        loading={loading}
      />
    </div>
  );
};

export default Results;
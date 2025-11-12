import { useState, useEffect } from 'react';
import { resultsAPI } from '../services/api';

export const useResults = () => {
  const [results, setResults] = useState({
    results: [],
    isProcessing: false,
    summary: {
      total: 0,
      successful: 0,
      failed: 0,
      totalScore: 0,
      averageScore: 0,
      successRate: 0
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const response = await resultsAPI.getAll();
      setResults(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  const clearResults = async () => {
    try {
      await resultsAPI.clear();
      await fetchResults();
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || 'Failed to clear results' 
      };
    }
  };

  const exportResults = async () => {
    try {
      const response = await resultsAPI.export();
      // Create download link
      const blob = new Blob([JSON.stringify(response.data, null, 2)], { 
        type: 'application/json' 
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'milkyway-results.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || 'Failed to export results' 
      };
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return {
    results,
    loading,
    error,
    fetchResults,
    clearResults,
    exportResults,
  };
};
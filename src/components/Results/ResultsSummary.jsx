import React from 'react';
import { Users, CheckCircle, XCircle, TrendingUp, Download, Trash2 } from 'lucide-react';
import StatsCard from '../Common/StatsCard';

const ResultsSummary = ({ summary, onExport, onClear, loading }) => {
  const { total, successful, failed, totalScore, averageScore, successRate } = summary;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">Processing Results</h2>
        <div className="flex space-x-3">
          <button
            onClick={onExport}
            disabled={loading || total === 0}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <Download size={16} />
            <span>Export Results</span>
          </button>
          <button
            onClick={onClear}
            disabled={loading || total === 0}
            className="btn-danger flex items-center space-x-2 disabled:opacity-50"
          >
            <Trash2 size={16} />
            <span>Clear Results</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Accounts"
          value={total}
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Successful"
          value={successful}
          subtitle={`${successRate.toFixed(1)}% success rate`}
          icon={CheckCircle}
          color="green"
        />
        <StatsCard
          title="Failed"
          value={failed}
          icon={XCircle}
          color="red"
        />
        <StatsCard
          title="Total Score"
          value={totalScore}
          subtitle={`Avg: ${averageScore.toFixed(1)}`}
          icon={TrendingUp}
          color="purple"
        />
      </div>
    </div>
  );
};

export default ResultsSummary;
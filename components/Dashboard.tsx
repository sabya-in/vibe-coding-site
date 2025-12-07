import React from 'react';
import { AnalysisResult } from '../types';
import ExecutiveSummary from './ExecutiveSummary';
import TranscriptSection from './TranscriptSection';
import SentimentGraph from './SentimentGraph';
import PerformanceMetrics from './PerformanceMetrics';
import CoachingMatrix from './CoachingMatrix';
import CoachingCard from './CoachingCard';

interface DashboardProps {
  data: AnalysisResult;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Row: Executive Summary & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ExecutiveSummary 
            performance={data.performance_metrics} 
            highValueMoments={data.high_value_moments} 
          />
        </div>
        <div className="lg:col-span-1">
          <PerformanceMetrics metrics={data.performance_metrics} />
        </div>
      </div>

      {/* Middle Row: Sentiment & Transcript */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SentimentGraph data={data.sentiment_graph_data} />
          <CoachingMatrix items={data.coaching_matrix} />
        </div>
        <div className="lg:col-span-1">
          <TranscriptSection transcript={data.transcript} />
        </div>
      </div>

      {/* Bottom Row: Coaching Card */}
      <div className="w-full">
        <CoachingCard card={data.coaching_card} />
      </div>
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { PerformanceMetrics, HighValueMoment } from '../types';
import { AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

interface ExecutiveSummaryProps {
  performance: PerformanceMetrics;
  highValueMoments: HighValueMoment[];
}

const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ performance, highValueMoments }) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-500 border-red-900 bg-red-900/10';
      case 'Medium': return 'text-amber-500 border-amber-900 bg-amber-900/10';
      case 'Low': return 'text-[#D4AF37] border-[#D4AF37]/30 bg-[#D4AF37]/10';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="font-cinzel text-xl text-[#F5F5F5]">Executive Summary</h2>
          <p className="text-xs text-[#666] uppercase tracking-wider mt-1">At-A-Glance Status</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-4xl font-cinzel font-bold text-[#F5F5F5]">
            {performance.overall_score}<span className="text-sm text-[#666] font-sans">/100</span>
          </span>
          <span className={`text-xs px-2 py-0.5 border rounded mt-1 ${getRiskColor(performance.deal_risk_level)}`}>
            {performance.deal_risk_level} Risk
          </span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-cinzel text-sm text-[#C4C4C4] mb-3 border-b border-[#222] pb-2">High-Value Moments</h3>
        <div className="space-y-3">
          {highValueMoments.map((moment, idx) => (
            <div key={idx} className="flex gap-3 group">
              <div className="min-w-[60px] text-xs font-mono text-[#D4AF37] pt-0.5">{moment.timestamp}</div>
              <div className="text-sm text-[#F5F5F5] font-serif-body border-l border-[#333] pl-3 group-hover:border-[#D4AF37] transition-colors">
                {moment.summary}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-[#222222] grid grid-cols-2 gap-4">
         <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
            <div className="text-xs">
                <span className="block text-[#666]">Momentum</span>
                <span className="text-[#F5F5F5] font-bold">{performance.deal_momentum_score}/100</span>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <ActivityIcon score={performance.coachability_score} />
            <div className="text-xs">
                <span className="block text-[#666]">Coachability</span>
                <span className="text-[#F5F5F5] font-bold">{performance.coachability_score}/100</span>
            </div>
         </div>
      </div>
    </div>
  );
};

const ActivityIcon: React.FC<{score: number}> = ({ score }) => {
    if (score > 80) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (score < 50) return <AlertTriangle className="w-4 h-4 text-red-500" />;
    return <CheckCircle className="w-4 h-4 text-[#D4AF37]" />;
}

export default ExecutiveSummary;

import React from 'react';
import { PerformanceMetrics as MetricsType } from '../types';
import { Mic, MessageSquare, Clock, PauseCircle } from 'lucide-react';

interface PerformanceMetricsProps {
  metrics: MetricsType;
}

const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({ metrics }) => {
  const items = [
    { label: "Rep Talk Ratio", value: `${metrics.talk_ratio_rep}%`, icon: Mic, good: metrics.talk_ratio_rep < 65 && metrics.talk_ratio_rep > 35 },
    { label: "Interruptions", value: metrics.interruption_count, icon: PauseCircle, good: metrics.interruption_count < 3 },
    { label: "Avg Question Depth", value: `${metrics.avg_question_depth}/5`, icon: MessageSquare, good: metrics.avg_question_depth > 3 },
    { label: "Monologues > 90s", value: metrics.monologue_fatigue_segments, icon: Clock, good: metrics.monologue_fatigue_segments === 0 },
  ];

  return (
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6 h-full">
      <h3 className="font-cinzel text-lg text-[#F5F5F5] mb-6">Performance KPIs</h3>
      <div className="grid grid-cols-1 gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-[#0F0F0F] rounded border border-[#1A1A1A] hover:border-[#333] transition-colors">
            <div className="flex items-center gap-3">
              <item.icon className={`w-4 h-4 ${item.good ? 'text-[#D4AF37]' : 'text-[#666]'}`} />
              <span className="text-sm text-[#C4C4C4] font-serif-body">{item.label}</span>
            </div>
            <span className={`font-cinzel font-bold ${item.good ? 'text-[#F5F5F5]' : 'text-red-400'}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-[#222222]">
          <div className="mb-2 flex justify-between text-xs text-[#666] uppercase">
             <span>Talk Ratio</span>
             <span>{metrics.talk_ratio_rep}% / {metrics.talk_ratio_customer}%</span>
          </div>
          <div className="h-2 w-full bg-[#1A1A1A] rounded-full overflow-hidden flex">
             <div className="h-full bg-[#D4AF37]" style={{ width: `${metrics.talk_ratio_rep}%` }}></div>
             <div className="h-full bg-[#333]" style={{ width: `${metrics.talk_ratio_customer}%` }}></div>
          </div>
          <div className="flex justify-between text-[10px] mt-1 text-[#444]">
              <span>Rep</span>
              <span>Customer</span>
          </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { SentimentDataPoint } from '../types';

interface SentimentGraphProps {
  data: SentimentDataPoint[];
}

const SentimentGraph: React.FC<SentimentGraphProps> = ({ data }) => {
  return (
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="font-cinzel text-lg text-[#F5F5F5]">Engagement & Sentiment Timeline</h3>
        <div className="flex gap-4 text-xs">
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 bg-[#D4AF37] opacity-20 border border-[#D4AF37]"></div>
             <span className="text-[#666]">Sentiment</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 bg-white opacity-10 border border-white"></div>
             <span className="text-[#666]">Engagement</span>
           </div>
        </div>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="sentimentGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              stroke="#333" 
              tick={{fill: '#666', fontSize: 10, fontFamily: 'monospace'}}
              tickFormatter={(val) => {
                  const mins = Math.floor(val / 60);
                  const secs = val % 60;
                  return `${mins}:${secs.toString().padStart(2, '0')}`;
              }}
            />
            <YAxis 
                hide 
                domain={[-1, 1]}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0F0F0F', borderColor: '#333', color: '#F5F5F5' }}
              itemStyle={{ color: '#D4AF37' }}
              labelFormatter={(val) => `${Math.floor(val / 60)}:${(val % 60).toString().padStart(2, '0')}`}
            />
            <ReferenceLine y={0} stroke="#222" />
            <Area 
              type="monotone" 
              dataKey="sentiment_score" 
              stroke="#D4AF37" 
              fill="url(#sentimentGradient)" 
              strokeWidth={2}
            />
            {/* Overlay normalized engagement score scaled to -1 to 1 graph for simplicity or secondary axis */}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentGraph;

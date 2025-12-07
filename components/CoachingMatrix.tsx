import React from 'react';
import { CoachingMatrixItem } from '../types';

interface CoachingMatrixProps {
  items: CoachingMatrixItem[];
}

const CoachingMatrix: React.FC<CoachingMatrixProps> = ({ items }) => {
  return (
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6">
      <h3 className="font-cinzel text-lg text-[#F5F5F5] mb-6">Methodology Check & Coaching</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#333]">
              <th className="font-cinzel text-xs text-[#D4AF37] uppercase py-3 w-1/5">Skill Area</th>
              <th className="font-cinzel text-xs text-[#D4AF37] uppercase py-3 w-16">Score</th>
              <th className="font-cinzel text-xs text-[#D4AF37] uppercase py-3 w-1/3">Evidence</th>
              <th className="font-cinzel text-xs text-[#D4AF37] uppercase py-3 w-1/3">Actionable Advice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A1A1A]">
            {items.map((item, idx) => (
              <tr key={idx} className="group hover:bg-[#0F0F0F] transition-colors">
                <td className="py-4 pr-4 font-serif-body text-sm font-bold text-[#F5F5F5]">
                  {item.skill_area}
                </td>
                <td className="py-4 pr-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-cinzel text-xs font-bold ${
                    item.score >= 8 ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 
                    item.score >= 5 ? 'bg-gray-800 text-gray-400' : 'bg-red-900/20 text-red-400'
                  }`}>
                    {item.score}
                  </div>
                </td>
                <td className="py-4 pr-4">
                  <blockquote className="text-xs text-[#999] italic border-l-2 border-[#333] pl-2 group-hover:border-[#D4AF37] transition-colors">
                    "{item.evidence_quote}"
                    <span className="block text-[10px] text-[#555] mt-1 font-mono not-italic">{item.timestamp}</span>
                  </blockquote>
                </td>
                <td className="py-4 text-sm text-[#C4C4C4] font-serif-body">
                  <ul className="list-disc pl-4 space-y-1">
                    {item.advice.split('. ').map((point, i) => (
                       point.trim() && <li key={i}>{point.replace(/^\W+/, '')}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CoachingMatrix;

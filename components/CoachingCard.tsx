import React from 'react';
import { CoachingCard as CardType } from '../types';
import { Star, Target, ArrowRight } from 'lucide-react';

interface CoachingCardProps {
  card: CardType;
}

const CoachingCard: React.FC<CoachingCardProps> = ({ card }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-green-900 group-hover:bg-green-600 transition-colors"></div>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-green-600" />
          <h3 className="font-cinzel text-lg text-[#F5F5F5]">Key Strengths</h3>
        </div>
        <ul className="space-y-4">
          {card.strengths.map((s, i) => (
            <li key={i} className="text-sm text-[#C4C4C4] font-serif-body pl-4 border-l border-green-900/50">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg p-6 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-amber-900 group-hover:bg-amber-600 transition-colors"></div>
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-amber-600" />
          <h3 className="font-cinzel text-lg text-[#F5F5F5]">Missed Ops</h3>
        </div>
        <ul className="space-y-4">
          {card.missed_opportunities.map((s, i) => (
            <li key={i} className="text-sm text-[#C4C4C4] font-serif-body pl-4 border-l border-amber-900/50">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#0F0F0F] border border-[#D4AF37] rounded-lg p-6 shadow-[0_0_15px_rgba(212,175,55,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <ArrowRight className="w-24 h-24 text-[#D4AF37]" />
        </div>
        <h3 className="font-cinzel text-lg text-[#D4AF37] mb-6">Action Plan</h3>
        <ul className="space-y-4 relative z-10">
          {card.action_steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#D4AF37] text-[#050505] flex items-center justify-center font-bold text-xs">
                {i + 1}
              </span>
              <span className="text-sm text-[#F5F5F5] font-serif-body pt-0.5">
                {s}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CoachingCard;

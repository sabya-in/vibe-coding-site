import React from 'react';
import { TranscriptTurn } from '../types';

interface TranscriptSectionProps {
  transcript: TranscriptTurn[];
}

const TranscriptSection: React.FC<TranscriptSectionProps> = ({ transcript }) => {
  return (
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-lg flex flex-col h-[600px]">
      <div className="p-4 border-b border-[#222222]">
        <h3 className="font-cinzel text-lg text-[#F5F5F5]">Transcript</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {transcript.map((turn, idx) => (
          <div key={idx} className="flex gap-3 group">
            <div className="w-12 flex-shrink-0 text-xs text-[#666] font-mono pt-1 text-right">
              {turn.timestamp}
            </div>
            <div className="flex-1">
              <div className={`text-xs font-bold uppercase mb-1 ${
                turn.speaker.toLowerCase().includes('rep') ? 'text-[#D4AF37]' : 'text-[#C4C4C4]'
              }`}>
                {turn.speaker}
              </div>
              <p className="text-sm font-serif-body text-[#F5F5F5] leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                {turn.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranscriptSection;

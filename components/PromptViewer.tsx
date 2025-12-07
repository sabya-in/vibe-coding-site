import React from 'react';
import { X } from 'lucide-react';
import { APP_SPEC_JSON } from '../constants';

interface PromptViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

const PromptViewer: React.FC<PromptViewerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#050505] border border-[#D4AF37] rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between p-6 border-b border-[#222]">
          <h2 className="font-cinzel text-2xl text-[#D4AF37]">App Blueprint: GAIMvantage Prompt</h2>
          <button onClick={onClose} className="text-[#666] hover:text-[#F5F5F5] transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 overflow-auto custom-scrollbar bg-[#0A0A0A]">
           <p className="font-serif-body text-[#C4C4C4] mb-4 text-sm">
             This is the core instruction set driving the AI's behavior, visual identity, and analytical logic.
           </p>
           <pre className="font-mono text-xs text-[#A3D9A5] whitespace-pre-wrap bg-[#050505] p-4 rounded border border-[#222]">
             {JSON.stringify(APP_SPEC_JSON, null, 2)}
           </pre>
        </div>
      </div>
    </div>
  );
};

export default PromptViewer;

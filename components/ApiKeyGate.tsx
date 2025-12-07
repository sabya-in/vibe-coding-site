import React, { useState } from 'react';
import { Lock, Unlock, Key } from 'lucide-react';

interface ApiKeyGateProps {
  onKeySubmit: (key: string) => void;
}

const ApiKeyGate: React.FC<ApiKeyGateProps> = ({ onKeySubmit }) => {
  const [key, setKey] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim().length > 10) {
      onKeySubmit(key.trim());
    }
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-[#0F0F0F] border border-[#222222] p-8 rounded-lg shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />
        
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#050505] border border-[#333] flex items-center justify-center mb-4 group-hover:border-[#D4AF37] transition-colors duration-500">
            <Lock className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <h2 className="font-cinzel text-2xl text-[#F5F5F5] mb-2">Authentication Required</h2>
          <p className="font-serif-body text-[#C4C4C4] text-sm leading-relaxed">
            Enter your secure Gemini API Key to access the Revenue Intelligence Engine.
            Your key is never stored on our servers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Key className="h-5 w-5 text-[#666]" />
            </div>
            <input
              type={isVisible ? "text" : "password"}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Paste API Key here..."
              className="w-full bg-[#050505] border border-[#222222] text-[#F5F5F5] text-sm rounded-md py-3 pl-10 pr-3 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={key.length < 10}
            className="w-full bg-[#D4AF37] text-[#050505] font-cinzel font-bold py-3 px-4 rounded hover:bg-[#F4DF90] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            Authenticate Engine
          </button>
        </form>
        
        <div className="mt-6 text-center">
             <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-xs text-[#666] hover:text-[#D4AF37] underline transition-colors">
                Get a Gemini API Key
             </a>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyGate;

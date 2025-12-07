import React from 'react';
import { Menu, X, Activity } from 'lucide-react';
import { APP_SPEC_JSON } from '../constants';

interface HeaderProps {
  onOpenPrompt: () => void;
  momentumScore?: number;
}

const Header: React.FC<HeaderProps> = ({ onOpenPrompt, momentumScore }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505] border-b border-[#222222] h-20 flex items-center px-6 justify-between shadow-2xl">
      <div className="flex items-center gap-4">
        <button 
          onClick={onOpenPrompt}
          className="group relative focus:outline-none"
          title="View App Spec"
        >
          <div className="w-10 h-10 rounded-full bg-[#0F0F0F] border border-[#D4AF37] flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <img 
              src="https://res.cloudinary.com/deubeu16b/image/upload/v1750868607/logo_aqw2pq.png" 
              alt="GAIM Logo" 
              className="w-8 h-8 object-contain"
            />
          </div>
        </button>
        <div>
          <h1 className="font-cinzel text-xl text-[#F5F5F5] tracking-wide relative">
            GAIMvantage<span className="text-[#D4AF37]">: Sales Intel</span>
          </h1>
          <p className="font-serif-body text-[#C4C4C4] text-xs tracking-wider uppercase">
            Turn Every Call Into Revenue Intelligence
          </p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <nav className="hidden md:flex gap-6 text-sm font-cinzel text-[#C4C4C4]">
          {['Calls', 'Coaching', 'Insights', 'Teams'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="hover:text-[#D4AF37] transition-colors duration-200 py-2 border-b-2 border-transparent hover:border-[#D4AF37]"
            >
              {item}
            </a>
          ))}
        </nav>
        
        {momentumScore !== undefined && (
          <div className="flex items-center gap-2 bg-[#0A0A0A] border border-[#D4AF37] px-4 py-1.5 rounded-full">
            <Activity className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-cinzel text-sm text-[#D4AF37]">
              Momentum: {momentumScore}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

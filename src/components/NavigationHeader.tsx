import React from 'react';
import { Crown, Image, BookOpen, Mail, Flame, Sparkles } from 'lucide-react';
import { sounds } from '../utils/audio';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavigationHeader: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'hero', label: 'Main', icon: Crown },
    { id: 'memories', label: 'Memories', icon: Image },
    { id: 'story', label: 'Our Story', icon: BookOpen },
    { id: 'letter', label: "Dad's Letter", icon: Mail },
    { id: 'cake', label: 'Cake', icon: Flame },
    { id: 'finale', label: 'Finale', icon: Sparkles },
  ];

  const handleTabClick = (tabId: string) => {
    sounds.playClick();
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-4 z-40 px-3 sm:px-4 max-w-5xl mx-auto w-full mb-8">
      <nav className="glass-panel p-2 sm:p-2.5 rounded-full flex items-center justify-between shadow-[0_15px_40px_rgba(0,0,0,0.7)] border border-amber-500/30">
        {/* Brand Badge */}
        <div
          onClick={() => handleTabClick('hero')}
          className="flex items-center gap-2 pl-2 sm:pl-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
            👑
          </div>
          <span className="font-extrabold text-white text-xs sm:text-sm tracking-tight font-heading">
            PRATHAM <span className="text-amber-400 font-cinzel">BIRTHDAY</span>
          </span>
        </div>

        {/* Tab Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-slate-950 shadow-md font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Son and Dad Tag */}
        <div className="pr-1 hidden sm:flex items-center">
          <span className="px-3 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-[11px] font-semibold">
            Dad &amp; Son ❤️
          </span>
        </div>
      </nav>
    </header>
  );
};

export default NavigationHeader;

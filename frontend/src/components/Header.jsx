import React from 'react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#111319] flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[#00E5A0]" data-icon="hub">hub</span>
        <h1 className="font-['Space_Grotesk'] font-black tracking-tighter text-[#00E5A0] text-lg">LogiTwin</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-6 mr-6">
          <span className="text-[#00E5A0] font-['Space_Grotesk'] font-bold text-sm cursor-pointer">Live Map</span>
          <span className="text-slate-400 font-['Space_Grotesk'] font-bold text-sm hover:text-white transition-colors cursor-pointer">What-If</span>
          <span className="text-slate-400 font-['Space_Grotesk'] font-bold text-sm hover:text-white transition-colors cursor-pointer">ETA</span>
          <span className="text-slate-400 font-['Space_Grotesk'] font-bold text-sm hover:text-white transition-colors cursor-pointer">Parser</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/20">
          <span className="material-symbols-outlined text-xs" data-icon="person">person</span>
        </div>
      </div>
    </header>
  );
}

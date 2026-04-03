import React from 'react';

export default function BottomNav({ currentMode, setCurrentMode }) {
  const getButtonClass = (modeName) => {
    const isActive = currentMode === modeName;
    return `flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-200 rounded-full ${
      isActive ? 'text-[#6effc0] bg-[#1d2025]' : 'text-slate-400 hover:text-white'
    }`;
  };

  const getIconStyle = (modeName) => {
    return currentMode === modeName ? { fontVariationSettings: "'FILL' 1" } : {};
  };

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center pb-8 px-4">
      <div className="bg-[#32353b]/80 backdrop-blur-xl w-[90%] max-w-md rounded-full flex justify-around items-center p-2 shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
        <button 
          className={getButtonClass("LIVE")} 
          onClick={() => setCurrentMode("LIVE")}
        >
          <span className="material-symbols-outlined text-lg" data-icon="map" style={getIconStyle("LIVE")}>map</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">Live Map</span>
        </button>
        <button 
          className={getButtonClass("WHAT_IF")} 
          onClick={() => setCurrentMode("WHAT_IF")}
        >
          <span className="material-symbols-outlined text-lg" data-icon="analytics" style={getIconStyle("WHAT_IF")}>analytics</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">What-If</span>
        </button>
        <button 
          className={getButtonClass("ETA")} 
          onClick={() => setCurrentMode("ETA")}
        >
          <span className="material-symbols-outlined text-lg" data-icon="schedule" style={getIconStyle("ETA")}>schedule</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">ETA</span>
        </button>
        <button 
          className={getButtonClass("PARSER")} 
          onClick={() => setCurrentMode("PARSER")}
        >
          <span className="material-symbols-outlined text-lg" data-icon="terminal" style={getIconStyle("PARSER")}>terminal</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">Parser</span>
        </button>
      </div>
    </nav>
  );
}

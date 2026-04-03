export default function BottomNav({ activeScreen, setActiveScreen }) {
  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center pb-8 px-4">
      <div className="bg-[#32353b]/80 backdrop-blur-xl w-[90%] max-w-md rounded-full flex justify-around items-center p-2 shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
        <button onClick={() => setActiveScreen('map')} className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-200 ${activeScreen === 'map' ? 'text-[#6effc0] bg-[#1d2025] rounded-full' : 'text-slate-400 hover:text-white'}`}>
          <span className="material-symbols-outlined text-lg" style={activeScreen === 'map' ? { fontVariationSettings: "'FILL' 1" } : {}}>map</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">Live Map</span>
        </button>
        <button onClick={() => setActiveScreen('whatif')} className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-200 ${activeScreen === 'whatif' ? 'text-[#6effc0] bg-[#1d2025] rounded-full' : 'text-slate-400 hover:text-white'}`}>
          <span className="material-symbols-outlined text-lg" style={activeScreen === 'whatif' ? { fontVariationSettings: "'FILL' 1" } : {}}>analytics</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">What-If</span>
        </button>
        <button onClick={() => setActiveScreen('eta')} className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-200 ${activeScreen === 'eta' ? 'text-[#6effc0] bg-[#1d2025] rounded-full' : 'text-slate-400 hover:text-white'}`}>
          <span className="material-symbols-outlined text-lg" style={activeScreen === 'eta' ? { fontVariationSettings: "'FILL' 1" } : {}}>schedule</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">ETA</span>
        </button>
        <button onClick={() => setActiveScreen('parser')} className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-200 ${activeScreen === 'parser' ? 'text-[#6effc0] bg-[#1d2025] rounded-full' : 'text-slate-400 hover:text-white'}`}>
          <span className="material-symbols-outlined text-lg" style={activeScreen === 'parser' ? { fontVariationSettings: "'FILL' 1" } : {}}>terminal</span>
          <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest font-medium mt-1">Parser</span>
        </button>
      </div>
    </nav>
  );
}

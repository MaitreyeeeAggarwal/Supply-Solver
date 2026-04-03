export default function TopBar({ activeScreen, setActiveScreen }) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#111319] flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[#00E5A0]" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
        <h1 className="font-['Space_Grotesk'] font-black tracking-tighter text-[#00E5A0] text-lg">LogiTwin</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-6 mr-6">
          <span 
            onClick={() => setActiveScreen('map')}
            className={`font-['Space_Grotesk'] font-bold text-sm cursor-pointer transition-colors ${activeScreen === 'map' ? 'text-[#00E5A0]' : 'text-slate-400 hover:text-white'}`}>Live Map</span>
          <span 
            onClick={() => setActiveScreen('whatif')}
            className={`font-['Space_Grotesk'] font-bold text-sm cursor-pointer transition-colors ${activeScreen === 'whatif' ? 'text-[#00E5A0]' : 'text-slate-400 hover:text-white'}`}>What-If</span>
          <span 
            onClick={() => setActiveScreen('eta')}
            className={`font-['Space_Grotesk'] font-bold text-sm cursor-pointer transition-colors ${activeScreen === 'eta' ? 'text-[#00E5A0]' : 'text-slate-400 hover:text-white'}`}>ETA</span>
          <span 
            onClick={() => setActiveScreen('parser')}
            className={`font-['Space_Grotesk'] font-bold text-sm cursor-pointer transition-colors ${activeScreen === 'parser' ? 'text-[#00E5A0]' : 'text-slate-400 hover:text-white'}`}>Parser</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/20">
          <span className="material-symbols-outlined text-xs">person</span>
        </div>
      </div>
    </header>
  );
}

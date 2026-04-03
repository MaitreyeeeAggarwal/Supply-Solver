import React from 'react';

export default function SimulationControls({ 
  isVisible, 
  weatherIntensity, 
  setWeatherIntensity,
  congestionFactor,
  setCongestionFactor
}) {
  if (!isVisible) return null;

  return (
    <div className="absolute top-[80px] left-1/2 -translate-x-1/2 z-40 bg-surface-container-highest/90 backdrop-blur-md rounded-2xl p-6 w-full max-w-lg border border-outline-variant/30 shadow-[0_32px_64px_rgba(0,0,0,0.5)] animate-in slide-in-from-top-4 fade-in duration-300">
      <div className="flex items-center gap-3 mb-6">
        <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>science</span>
        <div>
          <h2 className="font-headline font-bold text-on-surface">What-If Simulation Engine</h2>
          <p className="text-[10px] uppercase tracking-widest font-mono text-on-surface-variant">Adjust parameters to recalculate routing delay</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Weather Intensity Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs text-on-surface-variant">Weather Intensity (Rain/Flood)</label>
            <span className="font-mono text-sm text-primary">{weatherIntensity} mm/hr</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={weatherIntensity} 
            onChange={(e) => setWeatherIntensity(Number(e.target.value))}
            className="w-full h-1.5 bg-surface-container-low rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Congestion Factor Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs text-on-surface-variant">Toll Plaza Congestion Factor</label>
            <span className="font-mono text-sm text-secondary">{congestionFactor.toFixed(1)}x</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="10" 
            step="0.1"
            value={congestionFactor} 
            onChange={(e) => setCongestionFactor(Number(e.target.value))}
            className="w-full h-1.5 bg-surface-container-low rounded-lg appearance-none cursor-pointer accent-secondary"
          />
        </div>
      </div>
      
      <div className="mt-6 p-3 bg-error-container/10 border border-error/20 rounded-lg flex items-start gap-3">
        <span className="material-symbols-outlined text-error text-sm mt-0.5">warning</span>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          The Simulation Engine runs a real-time Dijkstra recalculation against the mock dataset. High risk modifiers trigger autonomous rerouting protocols.
        </p>
      </div>
    </div>
  );
}

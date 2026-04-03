import React from 'react';

export default function WeatherAlert({ intensity, score }) {
  // Simple clamped width for the intensity bar (max 100%)
  const widthPct = Math.min((intensity / 50) * 100, 100); 
  
  return (
    <div className="absolute top-6 right-6 z-10 glass-panel rounded-xl p-4 w-64 border border-outline-variant/10">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">BharatFS Real-time</p>
          <h3 className="font-headline font-bold text-lg text-on-surface">Weather Alert</h3>
        </div>
        <span className="material-symbols-outlined text-secondary" data-icon="cloud_sync" style={{fontVariationSettings: "'FILL' 1"}}>cloud_sync</span>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-on-surface-variant">Intensity</span>
          <span className="font-mono text-xs text-on-surface">{Math.round(intensity)}mm/hr</span>
        </div>
        <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-secondary to-error transition-all duration-300"
            style={{ width: `${widthPct}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center pt-2">
          <span className="text-xs text-on-surface-variant">Risk Score</span>
          <span className="font-mono text-sm font-bold text-error">{score.toFixed(1)} / 10</span>
        </div>
      </div>
    </div>
  );
}

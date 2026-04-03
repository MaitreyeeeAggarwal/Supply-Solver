import React from 'react';

export default function ETAScreen() {
  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Hero Section */}
      <div className="bg-surface-container-low px-6 py-10 flex flex-col items-center justify-center border-b border-outline-variant/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest mb-4 inline-flex items-center gap-1 border border-primary/30 z-10">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          AI Prediction Active
        </span>
        <h2 className="text-sm font-headline text-on-surface-variant uppercase tracking-widest mb-2 z-10">Predicted Arrival</h2>
        <h1 className="font-headline font-black text-6xl text-white tracking-tighter mb-4 z-10">14<span className="text-3xl text-primary">:</span>30</h1>
        
        <div className="glass-panel z-10 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-outline-variant/20">
          <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
          <span className="text-sm font-bold text-on-surface">85% Confidence Score</span>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Probability Bars */}
        <div className="space-y-4">
          <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant">Arrival Probability</h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-primary font-bold">On Time / Early</span>
                <span className="font-mono">73%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[73%]"></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-secondary font-bold">Mild Delay (&lt;30m)</span>
                <span className="font-mono">20%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[20%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-error font-bold">Severe Delay (&gt;30m)</span>
                <span className="font-mono">7%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-error w-[7%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Model Input Factors */}
        <div>
          <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4">Live Inference Factors</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
              <span className="material-symbols-outlined text-secondary">thunderstorm</span>
              <span className="text-xs text-on-surface-variant">Rain Intensity</span>
              <span className="font-mono font-bold text-error">+12m Impact</span>
            </div>
            
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
              <span className="material-symbols-outlined text-primary">toll</span>
              <span className="text-xs text-on-surface-variant">FASTag Congestion</span>
              <span className="font-mono font-bold text-primary">-4m Impact</span>
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
              <span className="material-symbols-outlined text-primary">gavel</span>
              <span className="text-xs text-on-surface-variant">Vahan Compliance</span>
              <span className="font-mono font-bold text-on-surface">Neutral</span>
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
              <span className="material-symbols-outlined text-secondary">history</span>
              <span className="text-xs text-on-surface-variant">Historical Travel Time</span>
              <span className="font-mono font-bold text-secondary">+5m Impact</span>
            </div>
          </div>
        </div>

        {/* 24h Forecast Sparkline (Mock SVG) */}
        <div>
          <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4">24h Delay Variance</h3>
          <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/10 h-32 relative flex items-end">
             <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
               <path d="M0 30 Q 10 20 20 30 T 40 25 T 60 10 T 80 15 T 100 5" fill="none" stroke="#6effc0" strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
               <path d="M0 30 Q 10 20 20 30 T 40 25 T 60 10 T 80 15 T 100 5 L 100 40 L 0 40 Z" fill="rgba(110,255,192,0.1)" stroke="none"></path>
             </svg>
             <div className="absolute inset-0 flex justify-between items-end px-4 pb-2 pb-[-20px] mb-[-24px] pointer-events-none text-[10px] font-mono text-on-surface-variant">
               <span>Now</span>
               <span>+6h</span>
               <span>+12h</span>
               <span>+24h</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

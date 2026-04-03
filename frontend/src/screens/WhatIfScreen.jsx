import React, { useState } from 'react';

export default function WhatIfScreen() {
  const [activeTab, setActiveTab] = useState('landslide');
  const [severity, setSeverity] = useState(80);
  const [congestion, setCongestion] = useState(65);

  const baseDelay = activeTab === 'landslide' ? 120 : activeTab === 'rain' ? 45 : 90;
  const currentDelay = Math.round(baseDelay * (severity / 100) + (congestion * 0.5));
  
  const currentCost = 15000 + Math.round(currentDelay * 120);
  const currentCO2 = 450 + Math.round(currentDelay * 2.5);

  const rerouteDelay = activeTab === 'landslide' ? 40 : activeTab === 'rain' ? 20 : 35;
  const rerouteCost = 18500;
  const rerouteCO2 = 520;

  return (
    <div className="flex-1 flex flex-col overflow-y-auto pb-32">
      {/* Scenario Tabs */}
      <div className="px-6 py-4 flex gap-4 overflow-x-auto border-b border-outline-variant/10 shrink-0 no-scrollbar">
        <button 
          onClick={() => setActiveTab('landslide')}
          className={`px-4 py-2 rounded-full text-sm font-headline font-bold whitespace-nowrap transition-colors ${activeTab === 'landslide' ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant hover:text-white'}`}>
          Landslide NH48
        </button>
        <button 
          onClick={() => setActiveTab('rain')}
          className={`px-4 py-2 rounded-full text-sm font-headline font-bold whitespace-nowrap transition-colors ${activeTab === 'rain' ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant hover:text-white'}`}>
          Heavy Rain
        </button>
        <button 
          onClick={() => setActiveTab('toll')}
          className={`px-4 py-2 rounded-full text-sm font-headline font-bold whitespace-nowrap transition-colors ${activeTab === 'toll' ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant hover:text-white'}`}>
          Toll Closure
        </button>
      </div>

      {/* Mini Map */}
      <div className="relative h-48 w-full bg-surface-container shrink-0 border-b border-outline-variant/10">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
          <path d="M50 100 Q 200 80 350 100" fill="none" opacity="0.9" stroke="#ffb4ab" strokeDasharray="6 4" strokeWidth="4"></path>
          <path d="M50 100 Q 200 180 350 100" fill="none" opacity="0.9" stroke="#00E5A0" strokeWidth="3"></path>
          <circle cx="50" cy="100" fill="#e1e2ea" r="4"></circle>
          <circle cx="350" cy="100" fill="#e1e2ea" r="4"></circle>
          <circle cx="200" cy="85" fill="#ffb4ab" r="6" className="animate-pulse"></circle>
        </svg>
        <div className="absolute top-4 left-4 bg-surface-container-highest/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-outline-variant/20">
          <span className="text-xs font-mono text-error flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-error"></span>
            Blocked Route
          </span>
          <span className="text-xs font-mono text-primary flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Suggested Reroute
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1">
        {/* Sliders */}
        <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 space-y-5">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-headline text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">thunderstorm</span>
                Weather Severity
              </label>
              <span className="font-mono text-sm font-bold text-secondary">{severity}%</span>
            </div>
            <input 
              type="range" min="0" max="100" value={severity} onChange={(e) => setSeverity(e.target.value)}
              className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-headline text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">traffic</span>
                Congestion Factor
              </label>
              <span className="font-mono text-sm font-bold text-error">{congestion}%</span>
            </div>
            <input 
              type="range" min="0" max="100" value={congestion} onChange={(e) => setCongestion(e.target.value)}
              className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-error"
            />
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-error/10 border border-error/20 p-4 rounded-xl flex flex-col gap-4">
            <h3 className="font-headline font-bold text-error text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">warning</span> Primary Route
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-baseline border-b border-error/10 pb-2">
                <span className="text-xs text-on-surface-variant">Delay</span>
                <span className="font-mono font-bold text-error">{currentDelay}m</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-error/10 pb-2">
                <span className="text-xs text-on-surface-variant">Cost</span>
                <span className="font-mono font-bold text-on-surface">₹{currentCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-on-surface-variant">CO₂</span>
                <span className="font-mono font-bold text-on-surface">{currentCO2}kg</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex flex-col gap-4">
            <h3 className="font-headline font-bold text-primary text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">alt_route</span> Suggested Reroute
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-baseline border-b border-primary/10 pb-2">
                <span className="text-xs text-on-surface-variant">Delay</span>
                <span className="font-mono font-bold text-primary">{rerouteDelay}m</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-primary/10 pb-2">
                <span className="text-xs text-on-surface-variant">Cost</span>
                <span className="font-mono font-bold text-on-surface">₹{rerouteCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-on-surface-variant">CO₂</span>
                <span className="font-mono font-bold text-on-surface">{rerouteCO2}kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full py-4 bg-primary text-on-primary font-headline font-black rounded-xl text-lg hover:bg-primary-fixed transition-colors shadow-[0_0_20px_rgba(110,255,192,0.3)] flex items-center justify-center gap-3">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
          Apply Reroute
        </button>
      </div>
    </div>
  );
}

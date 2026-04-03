import React from 'react';
import WeatherAlert from './WeatherAlert';

export default function MapOverlay({ vehicles, weatherIntensity, riskScore }) {
  const getPathTheme = (type) => {
    switch(type) {
      case 'highRisk': 
        return { stroke: '#ffb4ab', opacity: 0.9, dashArray: "12 4", width: 4 };
      case 'moderate': 
        return { stroke: '#f9bc46', opacity: 0.6, dashArray: "", width: 3 };
      case 'safe':
      default:
        return { stroke: '#00E5A0', opacity: 0.8, dashArray: "8 4", width: 3 };
    }
  };

  const getPinTheme = (type) => {
    switch(type) {
      case 'highRisk': return { fill: '#ffb4ab', effect: 'animate-ping' };
      case 'moderate': return { fill: '#f9bc46', effect: '' };
      case 'safe':
      default: return { fill: '#00E5A0', effect: 'animate-pulse shadow-[0_0_12px_#00E5A0]' };
    }
  };

  // We are currently mapping standard routes to the first 3 vehicles.
  // In a real app, routes would have coordinates linked to vehicles.
  const routePaths = [
    { id: 'path-1', d: "M100 400 Q 300 350 500 400 T 900 380", refVehicleIndex: 2 }, // VHL-1102 (Safe)
    { id: 'path-2', d: "M150 100 Q 400 150 550 300 T 850 500", refVehicleIndex: 1 }, // VHL-7718 (Moderate)
    { id: 'path-3', d: "M800 50 L 700 200 L 500 250", fill: "none", refVehicleIndex: 0 }, // VHL-9042 (High Risk)
  ];

  return (
    <section className="map-canvas w-full overflow-hidden">
      <img 
        className="w-full h-full object-cover grayscale opacity-40 transition-all duration-700" 
        style={{ filter: `grayscale(1) brightness(${1 - (riskScore / 20)})`}}
        data-alt="Dark stylized satellite map" 
        data-location="Mumbai, India" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOFwYeWW7GG6iz7BdCuExShbKDazUDPcVMG1DQirqPz1WdsW9ADaB1sjpvZS70qykxBrff8LvNkKSdkB3oBOuAmXoQZQ4OKspDo1fjw43iT3uBfoTtTAnf-tunBmLrWGxLjJmsMYYADf1LwK-l19JXzNCPrVmh9sc5peq6H-zhbdWp2izKEee0u4g7mh6XQRid8JCPMsYTVE9TOCWn-yu_UXIP-3Ai6j0EIFe4-3AV7oPAlSbjGc9GzLSkmRQuuDBmPq-PCYlqlVw0" 
        alt="Map background" 
      />
      
      {/* SVG Routes Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600">
        {routePaths.map(r => {
          const vType = vehicles[r.refVehicleIndex]?.routeType || 'safe';
          const theme = getPathTheme(vType);
          return (
            <path 
              key={r.id}
              d={r.d} 
              fill="none" 
              opacity={theme.opacity} 
              stroke={theme.stroke} 
              strokeDasharray={theme.dashArray} 
              strokeWidth={theme.width} 
              className="transition-all duration-500"
            />
          );
        })}

        {/* Vehicle Pins */}
        {vehicles.slice(0, 3).map((v) => {
          const theme = getPinTheme(v.routeType);
          return (
            <circle 
              key={`pin-${v.id}`}
              className={`${theme.effect} transition-colors duration-500`} 
              cx={v.position.cx} 
              cy={v.position.cy} 
              fill={theme.fill} 
              r="6" 
            />
          );
        })}
      </svg>

      <WeatherAlert intensity={weatherIntensity} score={riskScore} />

      {/* Floating Search/Filter */}
      <div className="absolute top-6 left-6 z-10 flex gap-2">
        <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-3 border border-outline-variant/20 shadow-lg">
          <span className="material-symbols-outlined text-sm text-primary" data-icon="search">search</span>
          <input className="bg-transparent border-none text-xs focus:ring-0 w-32 font-mono placeholder:text-slate-500 outline-none" placeholder="Search vehicle ID..." type="text" />
        </div>
        <button className="glass-panel rounded-full p-2 border border-outline-variant/20 hover:bg-surface-container-highest transition-colors shadow-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
        </button>
      </div>
    </section>
  );
}

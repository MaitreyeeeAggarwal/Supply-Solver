import React, { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { database } from '../firebase';

export default function LiveMapScreen() {
  const [rainIntensity, setRainIntensity] = useState(42);
  const [riskScore, setRiskScore] = useState(8.4);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=18.9&longitude=73.1&current=precipitation');
        const data = await res.json();
        const rain = data.current.precipitation || 0;
        setRainIntensity(rain);
        
        // Mock congestion count to 14 from the stats strip
        const congestion_count = 14; 
        const score = (rain * 0.4) + (congestion_count * 0.6);
        setRiskScore(Math.min(score, 10).toFixed(1));
      } catch (error) {
        console.error("Failed to fetch weather", error);
      }
    }
    fetchWeather();

    // Firebase Data Sync
    if (database) {
      const vehiclesRef = ref(database, 'vehicles');
      const unsubscribe = onValue(vehiclesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const formattedVehicles = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setVehicles(formattedVehicles);
        }
      }, (error) => {
        console.error("Firebase read error:", error);
      });

      return () => unsubscribe();
    }
  }, []);
  return (
    <>
      {/* Live Map Section */}
      <section className="map-canvas w-full overflow-hidden shrink-0">
        <img 
          className="w-full h-full object-cover grayscale opacity-40" 
          alt="Dark stylized satellite map" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOFwYeWW7GG6iz7BdCuExShbKDazUDPcVMG1DQirqPz1WdsW9ADaB1sjpvZS70qykxBrff8LvNkKSdkB3oBOuAmXoQZQ4OKspDo1fjw43iT3uBfoTtTAnf-tunBmLrWGxLjJmsMYYADf1LwK-l19JXzNCPrVmh9sc5peq6H-zhbdWp2izKEee0u4g7mh6XQRid8JCPMsYTVE9TOCWn-yu_UXIP-3Ai6j0EIFe4-3AV7oPAlSbjGc9GzLSkmRQuuDBmPq-PCYlqlVw0"
        />
        
        {/* SVG Routes Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600">
          <path d="M100 400 Q 300 350 500 400 T 900 380" fill="none" opacity="0.8" stroke="#00E5A0" strokeDasharray="8 4" strokeWidth="3"></path>
          <path d="M150 100 Q 400 150 550 300 T 850 500" fill="none" opacity="0.6" stroke="#f9bc46" strokeWidth="3"></path>
          <path d="M800 50 L 700 200 L 500 250" fill="none" opacity="0.9" stroke="#ffb4ab" strokeDasharray="12 4" strokeWidth="4"></path>
          
          <circle className="animate-pulse shadow-[0_0_12px_#00E5A0]" cx="500" cy="400" fill="#00E5A0" r="6"></circle>
          <circle cx="550" cy="300" fill="#f9bc46" r="6"></circle>
          <circle className="animate-ping" cx="500" cy="250" fill="#ffb4ab" r="6"></circle>
        </svg>

        {/* Weather Overlay */}
        <div className="absolute top-6 right-6 z-10 glass-panel rounded-xl p-4 w-64 border border-outline-variant/10">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">BharatFS Real-time</p>
              <h3 className="font-headline font-bold text-lg text-on-surface">Weather Alert</h3>
            </div>
            <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>cloud_sync</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-on-surface-variant">Intensity</span>
              <span className="font-mono text-xs text-on-surface">{rainIntensity}mm/hr</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-secondary to-error" style={{ width: `${(rainIntensity/100) * 100}%` }}></div>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-xs text-on-surface-variant">Risk Score</span>
              <span className="font-mono text-sm font-bold text-error">{riskScore} / 10</span>
            </div>
          </div>
        </div>

        {/* Floating Search/Filter */}
        <div className="absolute top-6 left-6 z-10 flex gap-2">
          <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-3 border border-outline-variant/20">
            <span className="material-symbols-outlined text-sm text-primary">search</span>
            <input className="bg-transparent border-none text-xs focus:ring-0 w-32 font-mono placeholder:text-slate-500" placeholder="Search vehicle ID..." type="text" />
          </div>
          <button className="glass-panel rounded-full p-2 border border-outline-variant/20 hover:bg-surface-container-highest transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
          </button>
        </div>
      </section>

      {/* Stat Strip */}
      <section className="bg-surface-container-low px-6 py-3 flex gap-8 items-center border-y border-outline-variant/10 shrink-0">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-on-surface-variant uppercase">Fleet Active</span>
          <span className="font-headline font-bold text-xl text-primary leading-none">1,284</span>
        </div>
        <div className="h-8 w-px bg-outline-variant/20"></div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-on-surface-variant uppercase text-secondary">At Risk</span>
          <span className="font-headline font-bold text-xl text-secondary leading-none">14</span>
        </div>
        <div className="h-8 w-px bg-outline-variant/20"></div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-on-surface-variant uppercase text-error">Delayed</span>
          <span className="font-headline font-bold text-xl text-error leading-none">03</span>
        </div>
      </section>

      {/* Shipment List */}
      <section className="flex-1 overflow-y-auto bg-surface p-6 space-y-4 pb-32">
        <h2 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4">Priority Logs</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vehicles.length > 0 ? (
            vehicles.map((v) => (
              <div key={v.id} className={`bg-surface-container-low rounded-xl overflow-hidden flex items-center border-l-4 p-4 hover:bg-surface-container transition-colors group cursor-pointer ${v.status === 'blocked' ? 'border-error' : v.status === 'caution' ? 'border-secondary' : 'border-primary'}`}>
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-on-surface">{v.vehicle_id}</span>
                    <span className="text-[10px] text-on-surface-variant">•</span>
                    <span className="text-[10px] uppercase font-mono text-on-surface-variant">{v.route}</span>
                  </div>
                  <p className="text-sm font-headline text-on-surface">{v.description}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <span className={`font-mono text-xs font-bold ${v.status === 'blocked' ? 'text-error' : v.status === 'caution' ? 'text-secondary' : 'text-primary'}`}>
                     {v.eta_status}
                  </span>
                  <div className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${v.status === 'blocked' ? 'bg-error-container text-on-error-container' : v.status === 'caution' ? 'bg-secondary-container text-on-secondary-container' : 'bg-primary-container text-on-primary-container'}`}>
                    {v.status}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-xs font-mono text-on-surface-variant col-span-2 text-center py-8">
               [No live vehicles fetched from Firebase yet, populate /vehicles path]
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import MapOverlay from './components/MapOverlay';
import StatStrip from './components/StatStrip';
import ShipmentList from './components/ShipmentList';
import BottomNav from './components/BottomNav';
import SimulationControls from './components/SimulationControls';
import { initialVehicles, fleetStats } from './data/mockData';

function App() {
  const [currentMode, setCurrentMode] = useState("LIVE");
  
  // Simulation State
  const [weatherIntensity, setWeatherIntensity] = useState(42);
  const [congestionFactor, setCongestionFactor] = useState(1.0);

  // Compute Global Risk Score: (rain_intensity * 0.4) + (congestion_factor * 0.6)
  // Scaling weather to 0-10 so it matches the design loosely
  const globalRiskScore = Math.min(((weatherIntensity / 10) * 0.4) + (congestionFactor * 0.6), 10);

  // Derive dynamic vehicle states based on simulation parameters
  const activeVehicles = useMemo(() => {
    return initialVehicles.map(v => {
      // Create dynamic delay based on congestion and weather
      const dynamicRiskAddition = globalRiskScore - 2.2; // 2.2 is approx the default score
      
      let dynamicEta = v.baseEtaDelay;
      if (dynamicRiskAddition > 0) {
        // If simulation increases risk, increase delays
        dynamicEta = Math.round(v.baseEtaDelay + (dynamicRiskAddition * 10 * congestionFactor));
      } else {
        // If weather gets better, reduce delay slightly
        dynamicEta = Math.round(v.baseEtaDelay * congestionFactor);
      }

      // Determine new route type and status
      let newRouteType = v.routeType;
      let newStatus = v.status;
      let newEvent = v.event;

      if (dynamicEta > 120) {
        newRouteType = "highRisk";
        newStatus = "Blocked";
        newEvent = v.routeType !== 'highRisk' ? "Autonomous re-routing blocked due to weather" : v.event;
      } else if (dynamicEta > 15) {
        newRouteType = "moderate";
        newStatus = "Caution";
        newEvent = v.routeType === 'safe' ? "Rising congestion detected, redirecting..." : v.event;
      } else {
        newRouteType = "safe";
        newStatus = "Active";
      }

      return {
        ...v,
        baseEtaDelay: dynamicEta,
        routeType: newRouteType,
        status: newStatus,
        event: newEvent
      };
    });
  }, [weatherIntensity, congestionFactor]);

  // Compute dynamic stats
  const dynamicStats = useMemo(() => {
    let atRiskCount = fleetStats.atRisk;
    let delayedCount = fleetStats.delayed;
    
    // Naive mock logic: scale up atRisk and delayed based on global risk
    if (globalRiskScore > 5) {
      atRiskCount += Math.floor(globalRiskScore * 5);
      delayedCount += Math.floor(globalRiskScore * 2);
    }
    
    return {
      active: fleetStats.active,
      atRisk: atRiskCount,
      delayed: delayedCount
    };
  }, [globalRiskScore]);

  return (
    <div className="flex flex-col h-screen bg-[#111319]">
      <Header />

      <main className="flex-1 mt-[68px] relative flex flex-col overflow-hidden">
        <SimulationControls 
          isVisible={currentMode === "WHAT_IF"}
          weatherIntensity={weatherIntensity}
          setWeatherIntensity={setWeatherIntensity}
          congestionFactor={congestionFactor}
          setCongestionFactor={setCongestionFactor}
        />

        <MapOverlay 
          vehicles={activeVehicles} 
          weatherIntensity={weatherIntensity}
          riskScore={globalRiskScore}
        />

        <StatStrip 
          active={dynamicStats.active} 
          atRisk={dynamicStats.atRisk} 
          delayed={dynamicStats.delayed} 
        />

        <ShipmentList vehicles={activeVehicles} />
      </main>

      <BottomNav currentMode={currentMode} setCurrentMode={setCurrentMode} />
    </div>
  );
}

export default App;

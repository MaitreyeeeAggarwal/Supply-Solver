import { useState } from 'react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import LiveMapScreen from './screens/LiveMapScreen';
import WhatIfScreen from './screens/WhatIfScreen';
import ETAScreen from './screens/ETAScreen';
import ParserScreen from './screens/ParserScreen';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('map');

  return (
    <div className="flex flex-col h-screen bg-[#111319] text-[#e1e2ea] font-['Inter'] overflow-hidden">
      <TopBar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      
      <main className="flex-1 mt-[68px] relative overflow-hidden flex flex-col pt-0">
        {activeScreen === 'map' && <LiveMapScreen />}
        {activeScreen === 'whatif' && <WhatIfScreen />}
        {activeScreen === 'eta' && <ETAScreen />}
        {activeScreen === 'parser' && <ParserScreen />}
      </main>

      <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import TimetableWorkspace from './TimetableWorkspace';
import RightPanel from './RightPanel';
import SettingsModal from './SettingsModal';

export default function TimetableApp() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="flex flex-col h-full w-full bg-[#F1F5F9] overflow-hidden relative">
      <Header onOpenSettings={() => setShowSettings(true)} />
      <div className="flex flex-col md:flex-row flex-1 overflow-y-auto md:overflow-hidden relative">
        <Sidebar />
        <TimetableWorkspace />
        <div className="hidden md:block flex-shrink-0 h-full">
          <RightPanel onOpenSettings={() => setShowSettings(true)} />
        </div>
      </div>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}

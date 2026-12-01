'use client';

import React from 'react';
import { Settings } from 'lucide-react';
import { useAppContext } from '@/lib/store';

export default function RightPanel({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { conflicts } = useAppContext();
  
  // Dummy stats for now, could be computed from state
  const roomUtilization = 82;
  const teacherWorkload = 68;

  return (
    <aside className="w-64 h-full bg-white border-l border-slate-200 flex flex-col flex-shrink-0">
      <div className="p-4 bg-slate-900 text-white">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">System Alerts</h3>
        <div className="mt-3 space-y-3">
          {conflicts.length > 0 ? (
            <div className="flex items-start gap-2">
              <div className="mt-1 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0 animate-pulse"></div>
              <p className="text-[11px] leading-snug">There are {conflicts.length} unresolved scheduling conflicts.</p>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <div className="mt-1 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"></div>
              <p className="text-[11px] leading-snug">All schedules are valid and conflict-free.</p>
            </div>
          )}
          <div className="flex items-start gap-2">
            <div className="mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
            <p className="text-[11px] leading-snug">Working in local MVP mode. Data will not persist across reloads.</p>
          </div>
        </div>
      </div>

      <div className="p-4 flex-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Resource Stats</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600">Room Utilization</span>
              <span className="font-bold">{roomUtilization}%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full" style={{ width: `${roomUtilization}%` }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600">Teacher Workload</span>
              <span className="font-bold">{teacherWorkload}%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${teacherWorkload}%` }}></div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Conflict Detection</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" defaultChecked className="accent-blue-600" />
              Teacher Overlap
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" defaultChecked className="accent-blue-600" />
              Room Double-Booking
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" defaultChecked className="accent-blue-600" />
              Subject Daily Limit
            </label>
          </div>
        </div>
      </div>

      <div className="p-4 mt-auto border-t border-slate-100">
        <button onClick={onOpenSettings} className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded flex items-center justify-center gap-2 transition-colors">
          <Settings size={14} />
          Grid Settings
        </button>
      </div>
    </aside>
  );
}

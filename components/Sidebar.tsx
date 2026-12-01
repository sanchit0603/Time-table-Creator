'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useAppContext } from '@/lib/store';

const colorStyles: Record<string, { bg: string, border: string, text: string, textLight: string }> = {
  red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', textLight: 'text-red-500' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', textLight: 'text-orange-500' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', textLight: 'text-amber-500' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', textLight: 'text-yellow-500' },
  lime: { bg: 'bg-lime-50', border: 'border-lime-200', text: 'text-lime-700', textLight: 'text-lime-500' },
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', textLight: 'text-green-500' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', textLight: 'text-emerald-500' },
  teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', textLight: 'text-teal-500' },
  cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-700', textLight: 'text-cyan-500' },
  sky: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', textLight: 'text-sky-500' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', textLight: 'text-blue-500' },
  indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', textLight: 'text-indigo-500' },
  violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', textLight: 'text-violet-500' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', textLight: 'text-purple-500' },
  fuchsia: { bg: 'bg-fuchsia-50', border: 'border-fuchsia-200', text: 'text-fuchsia-700', textLight: 'text-fuchsia-500' },
  pink: { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700', textLight: 'text-pink-500' },
  rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', textLight: 'text-rose-500' },
  slate: { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700', textLight: 'text-slate-500' },
  gray: { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', textLight: 'text-gray-500' },
  zinc: { bg: 'bg-zinc-50', border: 'border-zinc-200', text: 'text-zinc-700', textLight: 'text-zinc-500' },
  neutral: { bg: 'bg-neutral-50', border: 'border-neutral-200', text: 'text-neutral-700', textLight: 'text-neutral-500' },
  stone: { bg: 'bg-stone-50', border: 'border-stone-200', text: 'text-stone-700', textLight: 'text-stone-500' },
};

export default function Sidebar() {
  const { state, conflicts, setActiveClass, setActiveTeacher, setActiveRoom } = useAppContext();

  const handleDragStart = (e: React.DragEvent, subjectId: string) => {
    e.dataTransfer.setData('text/plain', subjectId);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside className="w-full md:w-64 md:h-full bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col md:flex-shrink-0 sticky md:static top-0 z-30 md:z-0 shadow-sm md:shadow-none">
      <div className="p-2 md:p-4 border-b border-slate-100 flex items-center md:items-stretch md:flex-col gap-2 md:gap-0">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider md:mb-2 block whitespace-nowrap">
          {state.viewMode === 'class' && 'Active Class'}
          {state.viewMode === 'teacher' && 'Active Teacher'}
          {state.viewMode === 'room' && 'Active Room'}
        </label>
        
        {state.viewMode === 'class' && (
          <select 
            className="w-full text-sm border border-slate-200 rounded p-1 md:p-2 bg-slate-50 outline-none focus:ring-1 focus:ring-blue-500"
            value={state.activeClassId}
            onChange={(e) => setActiveClass(e.target.value)}
          >
            {state.classes.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        )}

        {state.viewMode === 'teacher' && (
          <select 
            className="w-full text-sm border border-slate-200 rounded p-1 md:p-2 bg-slate-50 outline-none focus:ring-1 focus:ring-blue-500"
            value={state.activeTeacherId}
            onChange={(e) => setActiveTeacher(e.target.value)}
          >
            {state.teachers.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        )}

        {state.viewMode === 'room' && (
          <select 
            className="w-full text-sm border border-slate-200 rounded p-1 md:p-2 bg-slate-50 outline-none focus:ring-1 focus:ring-blue-500"
            value={state.activeRoomId}
            onChange={(e) => setActiveRoom(e.target.value)}
          >
            {state.rooms.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        )}
      </div>
      
      <div className="overflow-hidden flex flex-col md:flex-1">
        <div className="p-2 md:p-4 overflow-x-auto md:overflow-x-hidden md:overflow-y-auto w-full [&::-webkit-scrollbar]:hidden">
          <h3 className="hidden md:block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Drag Subjects</h3>
          <div className="flex flex-row md:flex-col gap-2 md:space-y-2 md:gap-0">
            {state.subjects.map(subject => {
              const teacher = state.teachers.find(t => t.id === subject.teacherId);
              const styles = colorStyles[teacher?.colorClass || 'blue'] || colorStyles.blue;

              return (
                <div 
                  key={subject.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, subject.id)}
                  className={`flex-shrink-0 w-32 md:w-auto p-2 md:p-3 border rounded cursor-move hover:shadow-sm transition-shadow group flex flex-col ${styles.bg} ${styles.border}`}
                >
                  <span className={`text-xs font-semibold block truncate ${styles.text}`}>{subject.name}</span>
                  <span className={`text-[10px] truncate ${styles.textLight}`}>{teacher?.shortName}</span>
                </div>
              );
            })}
          </div>
        </div>

        {conflicts.length > 0 && (
          <div className="hidden md:block mt-auto p-4 bg-slate-50 border-t border-slate-100 max-h-48 overflow-y-auto">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Global Conflicts</h3>
            <div className="space-y-2">
              {conflicts.map(conflict => (
                <div key={conflict.id} className="p-2 bg-red-50 border border-red-100 rounded flex gap-2">
                  <div className="text-red-500 flex-shrink-0 mt-0.5">
                    <AlertCircle size={16} />
                  </div>
                  <div className="text-[11px] leading-tight text-red-700">
                    {conflict.message}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

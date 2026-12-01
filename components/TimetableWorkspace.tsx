'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/store';
import { ScheduleEntry } from '@/lib/types';
import { Settings, Trash2 } from 'lucide-react';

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

export default function TimetableWorkspace() {
  const { state, assignSubject, removeScheduleEntry, conflicts, setViewMode } = useAppContext();
  const [dragOverCell, setDragOverCell] = useState<{ day: number, timeId: string } | null>(null);

  const activeClass = state.classes.find(c => c.id === state.activeClassId);
  const activeTeacher = state.teachers.find(t => t.id === state.activeTeacherId);
  const activeRoom = state.rooms.find(r => r.id === state.activeRoomId);

  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Determine which template to use based on view mode
  let activeTemplate = state.timeSlotTemplates[0];
  if (state.viewMode === 'class' && activeClass) {
    activeTemplate = state.timeSlotTemplates.find(t => t.id === activeClass.timeSlotTemplateId) || state.timeSlotTemplates[0];
  } else {
    activeTemplate = state.timeSlotTemplates[0]; // Currently Teachers/Rooms use default/first template logic for display
  }
  const activeTimeSlots = activeTemplate?.timeSlots || [];

  const handleDragOver = (e: React.DragEvent, day: number, timeId: string) => {
    e.preventDefault();
    setDragOverCell({ day, timeId });
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverCell(null);
  };

  const handleDrop = (e: React.DragEvent, day: number, timeId: string) => {
    e.preventDefault();
    setDragOverCell(null);
    const subjectId = e.dataTransfer.getData('text/plain');
    if (subjectId) {
      assignSubject(day, timeId, subjectId);
    }
  };

  const title = state.viewMode === 'class' ? `${activeClass?.name || 'Class'} Schedule` :
                state.viewMode === 'teacher' ? `${activeTeacher?.name || 'Teacher'} Schedule` :
                `${activeRoom?.name || 'Room'} Schedule`;

  return (
    <main className="flex-1 flex flex-col bg-slate-100 p-2 md:p-4 min-w-0 overflow-x-hidden overflow-y-visible shrink-0 md:shrink md:overflow-hidden">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 gap-4 flex-shrink-0">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
          <h2 className="text-lg md:text-xl font-bold text-slate-800">{title}</h2>
          <div className="hidden sm:block h-6 w-px bg-slate-300"></div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">View:</span>
            <div className="flex flex-wrap bg-white rounded border border-slate-200 p-0.5 w-full sm:w-auto">
              <button onClick={() => setViewMode('class')} className={`flex-1 sm:flex-none px-3 py-1.5 text-[11px] rounded ${state.viewMode === 'class' ? 'bg-slate-200 font-medium shadow-sm' : 'hover:bg-slate-50'}`}>Weekly</button>
              <button onClick={() => setViewMode('teacher')} className={`flex-1 sm:flex-none px-3 py-1.5 text-[11px] rounded ${state.viewMode === 'teacher' ? 'bg-slate-200 font-medium shadow-sm' : 'hover:bg-slate-50'}`}>Teacher View</button>
              <button onClick={() => setViewMode('room')} className={`flex-1 sm:flex-none px-3 py-1.5 text-[11px] rounded ${state.viewMode === 'room' ? 'bg-slate-200 font-medium shadow-sm' : 'hover:bg-slate-50'}`}>Room View</button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-white px-3 py-1.5 rounded border border-slate-200">
            <span className="text-slate-400">Periods:</span>
            <span className="font-bold">{activeTimeSlots.filter(s => !s.isBreak).length} / Day</span>
          </div>
          <div className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-white px-3 py-1.5 rounded border border-slate-200">
            <span className="text-slate-400">Duration:</span>
            <span className="font-bold">50 mins</span>
          </div>
        </div>
      </div>

      {conflicts.length > 0 && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 text-red-800 text-sm flex-shrink-0 max-h-32 overflow-y-auto">
          <div className="font-bold flex items-center gap-2 mb-2"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Active Conflicts ({conflicts.length})</div>
          <ul className="list-disc pl-5 space-y-1">
            {conflicts.map(c => (
              <li key={c.id} className="text-xs">{c.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Timetable Grid */}
      <div className="flex-1 min-h-[600px] md:min-h-0 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-auto">
        {/* Grid Header */}
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 min-w-[800px]">
          <div className="p-3 border-r border-slate-200 text-center font-bold text-[10px] text-slate-400 uppercase tracking-widest sticky left-0 bg-slate-50 z-10">Slots</div>
          {dayNames.map(day => (
            <div key={day} className="p-3 border-r border-slate-200 text-center font-bold text-sm text-slate-700">
              {day}
            </div>
          ))}
        </div>

        {/* Grid Body */}
        <div className="flex-1 grid grid-cols-7 min-w-[800px] content-start">
          {activeTimeSlots.map((slot, rowIndex) => {
            if (slot.isBreak) {
              return (
                <div key={slot.id} className="col-span-7 bg-slate-100 h-8 flex items-center justify-center border-b border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{slot.label} ({slot.startTime} - {slot.endTime})</span>
                </div>
              );
            }

            return (
              <div key={slot.id} className="contents group/row">
                <div className="border-r border-b border-slate-100 flex items-center justify-center flex-col p-1 sticky left-0 bg-white z-10 group-hover/row:bg-slate-50/50">
                  <span className="text-xs font-bold">{slot.startTime}</span>
                  <span className="text-[9px] text-slate-400 uppercase">{slot.label}</span>
                </div>
                
                {dayNames.map((_, dayIndex) => {
                  let entriesInCell: ScheduleEntry[] = [];
                  if (state.viewMode === 'class') {
                    entriesInCell = state.schedule.filter(se => se.classId === state.activeClassId && se.dayOfWeek === dayIndex && se.timeSlotId === slot.id);
                  } else if (state.viewMode === 'teacher') {
                    entriesInCell = state.schedule.filter(se => {
                      const subject = state.subjects.find(s => s.id === se.subjectId);
                      return subject?.teacherId === state.activeTeacherId && se.dayOfWeek === dayIndex && se.timeSlotId === slot.id;
                    });
                  } else if (state.viewMode === 'room') {
                    entriesInCell = state.schedule.filter(se => {
                      const cls = state.classes.find(c => c.id === se.classId);
                      return cls?.roomId === state.activeRoomId && se.dayOfWeek === dayIndex && se.timeSlotId === slot.id;
                    });
                  }
                  
                  const isDragOver = state.viewMode === 'class' && dragOverCell?.day === dayIndex && dragOverCell?.timeId === slot.id;
                  
                  // Check if any of these entries are involved in any conflict
                  const cellConflicts = conflicts.filter(c => entriesInCell.some(entry => c.relatedEntryIds.includes(entry.id)));
                  const hasConflict = cellConflicts.length > 0;

                  return (
                    <div 
                      key={`${dayIndex}-${slot.id}`}
                      className={`border-r border-b border-slate-100 p-2 relative ${isDragOver ? 'bg-blue-50/50' : ''} flex flex-col gap-1 overflow-hidden ${hasConflict ? 'bg-red-50 ring-1 ring-red-400 ring-inset' : ''}`}
                      onDragOver={state.viewMode === 'class' ? (e) => handleDragOver(e, dayIndex, slot.id) : undefined}
                      onDragLeave={state.viewMode === 'class' ? handleDragLeave : undefined}
                      onDrop={state.viewMode === 'class' ? (e) => handleDrop(e, dayIndex, slot.id) : undefined}
                    >
                      {entriesInCell.map(entry => {
                        const subject = state.subjects.find(s => s.id === entry.subjectId);
                        const teacher = state.teachers.find(t => t.id === subject?.teacherId);
                        const cls = state.classes.find(c => c.id === entry.classId);
                        const room = state.rooms.find(r => r.id === cls?.roomId);
                        
                        // Find conflicts specifically for this entry
                        const entryConflicts = conflicts.filter(c => c.relatedEntryIds.includes(entry.id));
                        const isEntryConflict = entryConflicts.length > 0;
                        const mainConflictMsg = entryConflicts[0]?.message;
                        
                        const styles = isEntryConflict ? colorStyles.red : (teacher ? (colorStyles[teacher.colorClass] || colorStyles.blue) : colorStyles.blue);

                        return (
                          <div key={entry.id} className={`w-full rounded border p-2 relative group flex flex-col ${isEntryConflict ? 'bg-white' : styles.bg} ${styles.border}`}>
                            <div className={`text-[11px] font-bold leading-none ${styles.text}`}>
                              {state.viewMode === 'class' ? subject?.name || 'Unknown' : 
                               state.viewMode === 'teacher' ? `${cls?.name} - ${subject?.name}` :
                               `${cls?.name} - ${subject?.name}`}
                            </div>
                            
                            {isEntryConflict ? (
                              <div className="text-[9px] text-red-500 mt-1 font-bold break-words line-clamp-3" title={mainConflictMsg}>{mainConflictMsg}</div>
                            ) : (
                              <div className={`text-[9px] mt-1 uppercase ${styles.textLight}`}>
                                {state.viewMode === 'class' ? `${room ? room.name : 'Unassigned'} • ${teacher?.shortName}` :
                                 state.viewMode === 'teacher' ? `${room ? room.name : 'Unassigned'}` :
                                 `${teacher?.shortName}`}
                              </div>
                            )}
                            
                            {isEntryConflict && (
                              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            )}

                            {state.viewMode === 'class' && (
                              <button 
                                onClick={() => removeScheduleEntry(entry.id)}
                                className="absolute top-1 right-1 p-1 bg-white rounded shadow-sm opacity-0 group-hover:opacity-100 hover:text-red-600 transition-opacity"
                              >
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        );
                      })}
                      {entriesInCell.length === 0 && isDragOver && (
                        <div className="h-full w-full rounded border border-dashed border-blue-400 bg-blue-50/50 flex items-center justify-center text-[10px] text-blue-500 pointer-events-none">Drop here</div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { AppState, ScheduleEntry, Conflict } from './types';

const defaultTeachers = [
  { id: 't1', name: 'Dr. Aris Thorne', shortName: 'Dr. Thorne', colorClass: 'blue' },
  { id: 't2', name: 'Prof. S. Miller', shortName: 'Prof. Miller', colorClass: 'purple' },
  { id: 't3', name: 'T. Richardson', shortName: 'Richardson', colorClass: 'amber' },
  { id: 't4', name: 'Dr. Lena Vark', shortName: 'Dr. Vark', colorClass: 'emerald' },
  { id: 't5', name: 'Prof. Kahn', shortName: 'Prof. Kahn', colorClass: 'indigo' },
  { id: 't6', name: 'Mr. West', shortName: 'Mr. West', colorClass: 'teal' },
  { id: 't7', name: 'Ms. Joli', shortName: 'Ms. Joli', colorClass: 'rose' },
];

const defaultSubjects = [
  { id: 's1', name: 'Advanced Physics', teacherId: 't1' },
  { id: 's2', name: 'Macro Economics', teacherId: 't2' },
  { id: 's3', name: 'Logic & Ethics', teacherId: 't3' },
  { id: 's4', name: 'Organic Chemistry', teacherId: 't4' },
  { id: 's5', name: 'Mathematics', teacherId: 't5' },
  { id: 's6', name: 'History', teacherId: 't6' },
  { id: 's7', name: 'World Lit.', teacherId: 't7' },
  { id: 's8', name: 'Biology Lab', teacherId: 't4' },
];

const defaultTimeSlotTemplates: AppState['timeSlotTemplates'] = [
  {
    id: 'tmpl_senior',
    name: 'Senior Timings',
    timeSlots: [
      { id: 'ts1', startTime: '08:00', endTime: '08:50', label: 'Period 1' },
      { id: 'ts2', startTime: '09:00', endTime: '09:50', label: 'Period 2' },
      { id: 'break1', startTime: '10:00', endTime: '10:20', label: 'Coffee Break', isBreak: true },
      { id: 'ts3', startTime: '10:20', endTime: '11:10', label: 'Period 3' },
      { id: 'ts4', startTime: '11:20', endTime: '12:10', label: 'Period 4' },
      { id: 'ts5', startTime: '12:20', endTime: '13:10', label: 'Period 5' },
      { id: 'ts6', startTime: '13:20', endTime: '14:10', label: 'Period 6' },
      { id: 'ts7', startTime: '14:20', endTime: '15:10', label: 'Period 7' },
    ]
  },
  {
    id: 'tmpl_primary',
    name: 'Primary Timings',
    timeSlots: [
      { id: 'p_ts1', startTime: '08:30', endTime: '09:15', label: 'Period 1' },
      { id: 'p_ts2', startTime: '09:15', endTime: '10:00', label: 'Period 2' },
      { id: 'p_break1', startTime: '10:00', endTime: '10:30', label: 'Snack Break', isBreak: true },
      { id: 'p_ts3', startTime: '10:30', endTime: '11:15', label: 'Period 3' },
      { id: 'p_ts4', startTime: '11:15', endTime: '12:00', label: 'Period 4' },
      { id: 'p_break2', startTime: '12:00', endTime: '13:00', label: 'Lunch', isBreak: true },
      { id: 'p_ts5', startTime: '13:00', endTime: '13:45', label: 'Period 5' },
      { id: 'p_ts6', startTime: '13:45', endTime: '14:30', label: 'Period 6' },
    ]
  }
];

const defaultClasses = [
  { id: 'c1', name: 'Class 12-A', roomId: 'r1', timeSlotTemplateId: 'tmpl_senior' },
  { id: 'c2', name: 'Class 12-B', roomId: 'r1', timeSlotTemplateId: 'tmpl_senior' }, // Deliberately sharing Rm 301 to show room conflict
  { id: 'c3', name: 'Class 1-A', roomId: 'r4', timeSlotTemplateId: 'tmpl_primary' },
];

const defaultRooms = [
  { id: 'r1', name: 'Rm 301' },
  { id: 'r2', name: 'Rm 402' },
  { id: 'r3', name: 'Library' },
  { id: 'r4', name: 'Rm 102' },
  { id: 'r5', name: 'Lab 4' },
];

const defaultSchedule: ScheduleEntry[] = [
  { id: 'se1', classId: 'c1', dayOfWeek: 0, timeSlotId: 'ts1', subjectId: 's5' },
  { id: 'se2', classId: 'c1', dayOfWeek: 2, timeSlotId: 'ts1', subjectId: 's6' },
  // Let's create deliberate conflicts for testing
  { id: 'se3', classId: 'c1', dayOfWeek: 1, timeSlotId: 'ts2', subjectId: 's1' }, // Thorne in 12-A, Rm 301
  { id: 'se4', classId: 'c2', dayOfWeek: 1, timeSlotId: 'ts2', subjectId: 's1' }, // Thorne also in 12-B, Rm 301 (Teacher & Room conflict!)
];

const initialState: AppState = {
  teachers: defaultTeachers,
  subjects: defaultSubjects,
  classes: defaultClasses,
  rooms: defaultRooms,
  timeSlotTemplates: defaultTimeSlotTemplates,
  schedule: defaultSchedule,
  activeClassId: 'c1',
  activeTeacherId: 't1',
  activeRoomId: 'r1',
  viewMode: 'class',
};

type AppContextType = {
  state: AppState;
  setActiveClass: (classId: string) => void;
  setActiveTeacher: (teacherId: string) => void;
  setActiveRoom: (roomId: string) => void;
  setViewMode: (mode: 'class' | 'teacher' | 'room') => void;
  assignSubject: (dayOfWeek: number, timeSlotId: string, subjectId: string) => void;
  removeScheduleEntry: (entryId: string) => void;
  updateTeachers: (teachers: AppState['teachers']) => void;
  updateSubjects: (subjects: AppState['subjects']) => void;
  updateClasses: (classes: AppState['classes']) => void;
  updateRooms: (rooms: AppState['rooms']) => void;
  updateTimeSlotTemplates: (templates: AppState['timeSlotTemplates']) => void;
  conflicts: Conflict[];
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<AppState>(initialState);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('timetable_state');
      if (stored) {
        try {
          setState(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse stored state', e);
        }
      }
      setMounted(true);
    }
  }, []);

  React.useEffect(() => {
    if (mounted && typeof window !== 'undefined') {
      localStorage.setItem('timetable_state', JSON.stringify(state));
    }
  }, [state, mounted]);

  const setActiveClass = useCallback((classId: string) => {
    setState((prev) => ({ ...prev, activeClassId: classId }));
  }, []);

  const setActiveTeacher = useCallback((teacherId: string) => {
    setState((prev) => ({ ...prev, activeTeacherId: teacherId }));
  }, []);

  const setActiveRoom = useCallback((roomId: string) => {
    setState((prev) => ({ ...prev, activeRoomId: roomId }));
  }, []);

  const setViewMode = useCallback((mode: 'class' | 'teacher' | 'room') => {
    setState((prev) => ({ ...prev, viewMode: mode }));
  }, []);

  const assignSubject = useCallback((dayOfWeek: number, timeSlotId: string, subjectId: string) => {
    setState((prev) => {
      // Find if we already have an entry for this class, day, and time slot
      const existingIndex = prev.schedule.findIndex(
        (se) => se.classId === prev.activeClassId && se.dayOfWeek === dayOfWeek && se.timeSlotId === timeSlotId
      );

      const newEntry: ScheduleEntry = {
        id: `se-${Date.now()}`,
        classId: prev.activeClassId,
        dayOfWeek,
        timeSlotId,
        subjectId,
      };

      const newSchedule = [...prev.schedule];
      if (existingIndex >= 0) {
        newSchedule[existingIndex] = newEntry;
      } else {
        newSchedule.push(newEntry);
      }

      return { ...prev, schedule: newSchedule };
    });
  }, []);

  const removeScheduleEntry = useCallback((entryId: string) => {
    setState((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((se) => se.id !== entryId),
    }));
  }, []);

  const updateTeachers = useCallback((teachers: AppState['teachers']) => setState(prev => ({ ...prev, teachers })), []);
  const updateSubjects = useCallback((subjects: AppState['subjects']) => setState(prev => ({ ...prev, subjects })), []);
  const updateClasses = useCallback((classes: AppState['classes']) => setState(prev => ({ ...prev, classes })), []);
  const updateRooms = useCallback((rooms: AppState['rooms']) => setState(prev => ({ ...prev, rooms })), []);
  const updateTimeSlotTemplates = useCallback((timeSlotTemplates: AppState['timeSlotTemplates']) => setState(prev => ({ ...prev, timeSlotTemplates })), []);

  // Compute conflicts
  const conflicts = useMemo(() => {
    const computedConflicts: Conflict[] = [];

    // Check Room Assignments in Settings
    // For each room, check if multiple classes are assigned to it
    state.rooms.forEach(room => {
      const classesWithRoom = state.classes.filter(c => c.roomId === room.id);
      if (classesWithRoom.length > 1) {
        const classNames = classesWithRoom.map(c => c.name).join(', ');
        computedConflicts.push({
          id: `cfl-global-room-${room.id}`,
          type: 'ROOM_DOUBLE_BOOKED',
          message: `Settings Conflict: Room ${room.name} is assigned to multiple classes (${classNames}). A room should only be assigned to one class.`,
          relatedEntryIds: [] // No specific schedule entries, it's global
        });
      }
    });
    
    const timeToMins = (time: string) => {
      if (!time) return 0;
      const [h, m] = time.split(':').map(Number);
      return (h || 0) * 60 + (m || 0);
    };

    const isOverlap = (start1: string, end1: string, start2: string, end2: string) => {
      return Math.max(timeToMins(start1), timeToMins(start2)) < Math.min(timeToMins(end1), timeToMins(end2));
    };

    const getSlotForEntry = (entry: ScheduleEntry) => {
      const cls = state.classes.find(c => c.id === entry.classId);
      const template = state.timeSlotTemplates.find(t => t.id === cls?.timeSlotTemplateId) || state.timeSlotTemplates[0];
      return template?.timeSlots.find(s => s.id === entry.timeSlotId);
    };

    // We will group entries by day to compare them efficiently
    const entriesByDay: Record<number, ScheduleEntry[]> = {};
    state.schedule.forEach(entry => {
      if (!entriesByDay[entry.dayOfWeek]) entriesByDay[entry.dayOfWeek] = [];
      entriesByDay[entry.dayOfWeek].push(entry);
    });

    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    Object.entries(entriesByDay).forEach(([dayStr, dayEntries]) => {
      const day = parseInt(dayStr);
      
      // Compare every pair of entries on this day
      for (let i = 0; i < dayEntries.length; i++) {
        for (let j = i + 1; j < dayEntries.length; j++) {
          const e1 = dayEntries[i];
          const e2 = dayEntries[j];
          
          const slot1 = getSlotForEntry(e1);
          const slot2 = getSlotForEntry(e2);
          
          if (!slot1 || !slot2) continue;

          if (isOverlap(slot1.startTime, slot1.endTime, slot2.startTime, slot2.endTime)) {
            // Check Teacher Overlap
            const sub1 = state.subjects.find(s => s.id === e1.subjectId);
            const sub2 = state.subjects.find(s => s.id === e2.subjectId);
            
            if (sub1 && sub2 && sub1.teacherId === sub2.teacherId) {
              const teacher = state.teachers.find(t => t.id === sub1.teacherId);
              const cls1 = state.classes.find(c => c.id === e1.classId)?.name || 'Unknown';
              const cls2 = state.classes.find(c => c.id === e2.classId)?.name || 'Unknown';
              
              // We'll create a conflict for this pair. To avoid many duplicate pairwise conflicts,
              // we can just add it. Alternatively, we could group them. 
              // For simplicity, a pairwise conflict is okay, or we can look up an existing one.
              const conflictId = `cfl-t-${teacher?.id}-${day}-${e1.id}-${e2.id}`;
              computedConflicts.push({
                id: conflictId,
                type: 'TEACHER_OVERLAP',
                message: `${teacher?.shortName} is double-booked on ${dayNames[day]} between ${cls1} and ${cls2}.`,
                relatedEntryIds: [e1.id, e2.id]
              });
            }

            // Check Room Overlap
            const cls1 = state.classes.find(c => c.id === e1.classId);
            const cls2 = state.classes.find(c => c.id === e2.classId);
            
            if (cls1 && cls2 && cls1.roomId && cls1.roomId === cls2.roomId && cls1.id !== cls2.id) {
              const room = state.rooms.find(r => r.id === cls1.roomId);
              const conflictId = `cfl-r-${room?.id}-${day}-${e1.id}-${e2.id}`;
              computedConflicts.push({
                id: conflictId,
                type: 'ROOM_DOUBLE_BOOKED',
                message: `Room ${room?.name} is double-booked on ${dayNames[day]} between ${cls1.name} and ${cls2.name}.`,
                relatedEntryIds: [e1.id, e2.id]
              });
            }
          }
        }
      }
    });

    return computedConflicts;
  }, [state.schedule, state.subjects, state.teachers, state.classes, state.rooms, state.timeSlotTemplates]);

  if (!mounted) {
    return null; // Prevent hydration mismatch by rendering only after mount
  }

  return (
    <AppContext.Provider value={{ 
      state, 
      setActiveClass, 
      setActiveTeacher,
      setActiveRoom,
      setViewMode,
      assignSubject, 
      removeScheduleEntry, 
      updateTeachers,
      updateSubjects,
      updateClasses,
      updateRooms,
      updateTimeSlotTemplates,
      conflicts 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

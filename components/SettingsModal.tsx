'use client';

import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useAppContext } from '@/lib/store';
import { Teacher, Subject, ClassGroup, Room, TimeSlotTemplate } from '@/lib/types';

type Tab = 'teachers' | 'subjects' | 'classes' | 'rooms' | 'timeslots';

export default function SettingsModal({ onClose }: { onClose: () => void }) {
  const { state, updateTeachers, updateSubjects, updateClasses, updateRooms, updateTimeSlotTemplates } = useAppContext();
  const [activeTab, setActiveTab] = useState<Tab>('teachers');

  // Local state for editing to avoid constant re-renders from context
  const [teachers, setTeachers] = useState(state.teachers);
  const [subjects, setSubjects] = useState(state.subjects);
  const [classes, setClasses] = useState(state.classes);
  const [rooms, setRooms] = useState(state.rooms);
  const [timeSlotTemplates, setTimeSlotTemplates] = useState(state.timeSlotTemplates);

  const handleSave = () => {
    updateTeachers(teachers);
    updateSubjects(subjects);
    updateClasses(classes);
    updateRooms(rooms);
    updateTimeSlotTemplates(timeSlotTemplates);
    onClose();
  };

  const renderTabs = () => (
    <div className="flex border-b border-slate-200 mb-6">
      {[
        { id: 'teachers', label: 'Teachers' },
        { id: 'subjects', label: 'Subjects' },
        { id: 'classes', label: 'Classes' },
        { id: 'rooms', label: 'Rooms' },
        { id: 'timeslots', label: 'Time Slots' },
      ].map(tab => (
        <button
          key={tab.id}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
          onClick={() => setActiveTab(tab.id as Tab)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">System Configuration</h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded text-slate-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 flex-1 overflow-y-auto">
          {renderTabs()}
          
          {activeTab === 'teachers' && (
            <TeachersEditor teachers={teachers} setTeachers={setTeachers} />
          )}
          {activeTab === 'subjects' && (
            <SubjectsEditor subjects={subjects} setSubjects={setSubjects} teachers={teachers} />
          )}
          {activeTab === 'classes' && (
            <ClassesEditor classes={classes} setClasses={setClasses} rooms={rooms} timeSlotTemplates={timeSlotTemplates} />
          )}
          {activeTab === 'rooms' && (
            <RoomsEditor rooms={rooms} setRooms={setRooms} />
          )}
          {activeTab === 'timeslots' && (
            <TimeSlotTemplatesEditor templates={timeSlotTemplates} setTemplates={setTimeSlotTemplates} />
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded hover:bg-slate-50 text-sm font-medium transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 text-sm font-medium transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// Editor Components...
function TeachersEditor({ teachers, setTeachers }: { teachers: Teacher[], setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>> }) {
  const add = () => {
    setTeachers([...teachers, { id: `t${Date.now()}`, name: 'New Teacher', shortName: 'New', colorClass: 'blue' }]);
  };
  const update = (id: string, field: keyof Teacher, value: string) => {
    setTeachers(teachers.map(t => t.id === id ? { ...t, [field]: value } : t));
  };
  const remove = (id: string) => setTeachers(teachers.filter(t => t.id !== id));

  const colors = [
    'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 
    'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 
    'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone'
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-700">Manage Teachers</h3>
        <button onClick={add} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 font-medium transition-colors"><Plus size={14} /> Add Teacher</button>
      </div>
      <div className="space-y-2">
        {teachers.map(t => (
          <div key={t.id} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-start sm:items-center bg-slate-50 p-2 rounded border border-slate-200">
            <input 
              value={t.name} onChange={(e) => update(t.id, 'name', e.target.value)} 
              className="w-full sm:flex-1 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Full Name" 
            />
            <div className="flex w-full sm:w-auto gap-2">
              <input 
                value={t.shortName} onChange={(e) => update(t.id, 'shortName', e.target.value)} 
                className="w-1/2 sm:w-24 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Short Name" 
              />
              <select 
                value={t.colorClass || 'blue'} onChange={(e) => update(t.id, 'colorClass', e.target.value)}
                className="flex-1 sm:w-28 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none bg-white"
              >
                {colors.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button onClick={() => remove(t.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SubjectsEditor({ subjects, setSubjects, teachers }: { subjects: Subject[], setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>, teachers: Teacher[] }) {
  const add = () => {
    setSubjects([...subjects, { id: `s${Date.now()}`, name: 'New Subject', teacherId: teachers[0]?.id || '' }]);
  };
  const update = (id: string, field: keyof Subject, value: string) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };
  const remove = (id: string) => setSubjects(subjects.filter(s => s.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-700">Manage Subjects</h3>
        <button onClick={add} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 font-medium transition-colors"><Plus size={14} /> Add Subject</button>
      </div>
      <div className="space-y-2">
        {subjects.map(s => (
          <div key={s.id} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-start sm:items-center bg-slate-50 p-2 rounded border border-slate-200">
            <input 
              value={s.name} onChange={(e) => update(s.id, 'name', e.target.value)} 
              className="w-full sm:flex-1 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Subject Name" 
            />
            <div className="flex w-full sm:w-auto gap-2">
              <select 
                value={s.teacherId} onChange={(e) => update(s.id, 'teacherId', e.target.value)}
                className="flex-1 sm:w-48 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none bg-white"
              >
                {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <button onClick={() => remove(s.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClassesEditor({ classes, setClasses, rooms, timeSlotTemplates }: { classes: ClassGroup[], setClasses: React.Dispatch<React.SetStateAction<ClassGroup[]>>, rooms: Room[], timeSlotTemplates: TimeSlotTemplate[] }) {
  const add = () => setClasses([...classes, { id: `c${Date.now()}`, name: 'New Class', roomId: rooms[0]?.id, timeSlotTemplateId: timeSlotTemplates[0]?.id }]);
  const update = (id: string, field: keyof ClassGroup, value: string) => setClasses(classes.map(c => c.id === id ? { ...c, [field]: value } : c));
  const remove = (id: string) => setClasses(classes.filter(c => c.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-700">Manage Classes</h3>
        <button onClick={add} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 font-medium transition-colors"><Plus size={14} /> Add Class</button>
      </div>
      <div className="space-y-2">
        {classes.map(c => (
          <div key={c.id} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-start sm:items-center bg-slate-50 p-2 rounded border border-slate-200">
            <input 
              value={c.name} onChange={(e) => update(c.id, 'name', e.target.value)} 
              className="w-full sm:flex-1 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Class Name (e.g. 12-A)" 
            />
            <div className="flex w-full sm:w-auto gap-2">
              <select 
                value={c.roomId || ''} onChange={(e) => update(c.id, 'roomId', e.target.value)}
                className="flex-1 sm:w-32 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="" disabled>Select Room</option>
                {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              <select 
                value={c.timeSlotTemplateId || ''} onChange={(e) => update(c.id, 'timeSlotTemplateId', e.target.value)}
                className="flex-1 sm:w-32 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="" disabled>Select Timings</option>
                {timeSlotTemplates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <button onClick={() => remove(c.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoomsEditor({ rooms, setRooms }: { rooms: Room[], setRooms: React.Dispatch<React.SetStateAction<Room[]>> }) {
  const add = () => setRooms([...rooms, { id: `r${Date.now()}`, name: 'New Room' }]);
  const update = (id: string, name: string) => setRooms(rooms.map(r => r.id === id ? { ...r, name } : r));
  const remove = (id: string) => setRooms(rooms.filter(r => r.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-700">Manage Rooms</h3>
        <button onClick={add} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 font-medium transition-colors"><Plus size={14} /> Add Room</button>
      </div>
      <div className="space-y-2">
        {rooms.map(r => (
          <div key={r.id} className="flex gap-3 items-center bg-slate-50 p-2 rounded border border-slate-200">
            <input 
              value={r.name} onChange={(e) => update(r.id, e.target.value)} 
              className="flex-1 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Room Name" 
            />
            <button onClick={() => remove(r.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimeSlotTemplatesEditor({ templates, setTemplates }: { templates: TimeSlotTemplate[], setTemplates: React.Dispatch<React.SetStateAction<TimeSlotTemplate[]>> }) {
  const addTemplate = () => {
    setTemplates([...templates, { id: `tmpl${Date.now()}`, name: 'New Template', timeSlots: [] }]);
  };
  const updateTemplateName = (id: string, name: string) => {
    setTemplates(templates.map(t => t.id === id ? { ...t, name } : t));
  };
  const removeTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
  };

  const addSlot = (templateId: string) => {
    setTemplates(templates.map(t => t.id === templateId ? { ...t, timeSlots: [...t.timeSlots, { id: `ts${Date.now()}`, startTime: '00:00', endTime: '00:00', label: 'New Period' }] } : t));
  };
  const updateSlot = (templateId: string, slotId: string, field: string, value: any) => {
    setTemplates(templates.map(t => t.id === templateId ? {
      ...t, timeSlots: t.timeSlots.map(s => s.id === slotId ? { ...s, [field]: value } : s)
    } : t));
  };
  const removeSlot = (templateId: string, slotId: string) => {
    setTemplates(templates.map(t => t.id === templateId ? { ...t, timeSlots: t.timeSlots.filter(s => s.id !== slotId) } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-700">Manage Time Templates</h3>
        <button onClick={addTemplate} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded hover:bg-blue-100 font-medium transition-colors"><Plus size={14} /> Add Template</button>
      </div>
      
      {templates.map(tmpl => (
        <div key={tmpl.id} className="border border-slate-200 rounded p-4 bg-slate-50">
          <div className="flex gap-3 items-center mb-4">
            <input 
              value={tmpl.name} onChange={(e) => updateTemplateName(tmpl.id, e.target.value)} 
              className="flex-1 text-sm p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 outline-none font-bold text-slate-700" placeholder="Template Name" 
            />
            <button onClick={() => removeTemplate(tmpl.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Remove Template"><Trash2 size={16} /></button>
          </div>
          
          <div className="space-y-2 mb-3">
            {tmpl.timeSlots.map(t => (
              <div key={t.id} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-start sm:items-center bg-white p-2 rounded border border-slate-200 shadow-sm">
                <input 
                  value={t.label} onChange={(e) => updateSlot(tmpl.id, t.id, 'label', e.target.value)} 
                  className="w-full sm:flex-1 text-sm p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Label" 
                />
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input 
                    type="time" value={t.startTime} onChange={(e) => updateSlot(tmpl.id, t.id, 'startTime', e.target.value)} 
                    className="flex-1 sm:w-28 text-sm p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none" 
                  />
                  <span className="text-slate-400 text-sm">-</span>
                  <input 
                    type="time" value={t.endTime} onChange={(e) => updateSlot(tmpl.id, t.id, 'endTime', e.target.value)} 
                    className="flex-1 sm:w-28 text-sm p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none" 
                  />
                  <label className="flex items-center gap-1 text-xs text-slate-600 whitespace-nowrap px-2">
                    <input type="checkbox" checked={!!t.isBreak} onChange={(e) => updateSlot(tmpl.id, t.id, 'isBreak', e.target.checked)} className="accent-blue-600" />
                    Break
                  </label>
                  <button onClick={() => removeSlot(tmpl.id, t.id)} className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => addSlot(tmpl.id)} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 font-medium transition-colors"><Plus size={14} /> Add Slot</button>
        </div>
      ))}
      <p className="text-xs text-slate-500 mt-2">Note: Changing time slots will not automatically adjust existing schedule entries. Ensure you update slots carefully.</p>
    </div>
  );
}

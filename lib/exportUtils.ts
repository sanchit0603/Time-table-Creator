import * as XLSX from 'xlsx';
import { AppState } from './types';

export function exportToCSV(state: AppState) {
  const dayNames = ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const wb = XLSX.utils.book_new();

  state.classes.forEach(cls => {
    const activeTemplate = state.timeSlotTemplates.find(t => t.id === cls.timeSlotTemplateId) || state.timeSlotTemplates[0];
    const activeTimeSlots = activeTemplate?.timeSlots || [];
    const room = state.rooms.find(r => r.id === cls.roomId);
    const roomName = room ? room.name : 'Unassigned';

    // Build main timetable rows
    const data: any[][] = [];
    data.push([`Class: ${cls.name}`, `Room: ${roomName}`]);
    data.push([]); // empty row
    data.push(dayNames);

    // Keep track of teachers for this class
    const classTeachers = new Map<string, string>(); // teacher.id -> teacher.name (Subject Name)

    activeTimeSlots.forEach(slot => {
      const row = [`${slot.startTime} - ${slot.endTime}`];
      
      if (slot.isBreak) {
        for (let day = 0; day < 6; day++) {
          row.push(slot.label);
        }
      } else {
        for (let day = 0; day < 6; day++) {
          const entries = state.schedule.filter(se => se.classId === cls.id && se.dayOfWeek === day && se.timeSlotId === slot.id);
          
          if (entries.length > 0) {
            const cellText = entries.map(entry => {
              const subject = state.subjects.find(s => s.id === entry.subjectId);
              const teacher = state.teachers.find(t => t.id === subject?.teacherId);
              
              if (subject && teacher) {
                if (!classTeachers.has(teacher.id)) {
                  classTeachers.set(teacher.id, `${teacher.name} (${subject.name})`);
                }
                return `${subject.name} (${teacher.shortName})`;
              }
              return '';
            }).filter(Boolean).join(' | ');
            row.push(cellText);
          } else {
            row.push("");
          }
        }
      }
      data.push(row);
    });

    data.push([]); // empty row
    data.push([]); // empty row
    
    // Add secondary table for teachers
    data.push(['Teachers for this class']);
    data.push(['Teacher Name', 'Subject Taught']);
    
    classTeachers.forEach((desc, id) => {
      const teacher = state.teachers.find(t => t.id === id);
      const subjectNames = state.subjects
        .filter(s => s.teacherId === id && state.schedule.some(se => se.classId === cls.id && se.subjectId === s.id))
        .map(s => s.name)
        .join(', ');
        
      if (teacher) {
        data.push([teacher.name, subjectNames]);
      }
    });

    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 15 }, // Time
      { wch: 20 }, // Monday
      { wch: 20 }, // Tuesday
      { wch: 20 }, // Wednesday
      { wch: 20 }, // Thursday
      { wch: 20 }, // Friday
      { wch: 20 }, // Saturday
    ];

    XLSX.utils.book_append_sheet(wb, ws, cls.name.substring(0, 31)); // max sheet name length is 31
  });

  XLSX.writeFile(wb, 'School_Timetable.xlsx');
}

export type Teacher = {
  id: string;
  name: string;
  shortName: string;
  colorClass: string;
};

export type Subject = {
  id: string;
  name: string;
  teacherId: string;
};

export type ClassGroup = {
  id: string;
  name: string;
  roomId?: string;
  timeSlotTemplateId?: string;
};

export type Room = {
  id: string;
  name: string;
};

export type TimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
  label: string; // e.g., 'Period 1'
  isBreak?: boolean;
};

export type TimeSlotTemplate = {
  id: string;
  name: string;
  timeSlots: TimeSlot[];
};

export type ScheduleEntry = {
  id: string;
  classId: string;
  dayOfWeek: number; // 0 = Monday, 4 = Friday
  timeSlotId: string;
  subjectId: string;
};

export type Conflict = {
  id: string;
  type: 'TEACHER_OVERLAP' | 'ROOM_DOUBLE_BOOKED' | 'SUBJECT_LIMIT';
  message: string;
  relatedEntryIds: string[];
};

export type AppState = {
  teachers: Teacher[];
  subjects: Subject[];
  classes: ClassGroup[];
  rooms: Room[];
  timeSlotTemplates: TimeSlotTemplate[];
  schedule: ScheduleEntry[];
  activeClassId: string;
  activeTeacherId?: string;
  activeRoomId?: string;
  viewMode: 'class' | 'teacher' | 'room';
};

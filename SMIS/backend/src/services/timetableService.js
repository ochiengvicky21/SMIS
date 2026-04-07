const WORKING_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const START_HOUR = 8;
const END_HOUR = 16;
const LESSON_MINUTES = 45;

const timeSlots = () => {
  const slots = [];
  for (let hour = START_HOUR; hour < END_HOUR; hour++) {
    const start = `${String(hour).padStart(2, '0')}:00:00`;
    const end = `${String(hour).padStart(2, '0')}:${LESSON_MINUTES.toString().padStart(2, '0')}:00`;
    slots.push({ start_time: start, end_time: end });
  }
  return slots;
};

const generateTimetable = ({ classes, subjects, teachers, scheduleRequests }) => {
  const slots = timeSlots();
  const timetable = [];
  const teacherLoad = {};

  const teacherAvailability = teachers.reduce((acc, teacher) => {
    acc[teacher.id] = WORKING_DAYS.flatMap((day) => slots.map((slot) => ({ day_of_week: day, ...slot, teacher_id: teacher.id, class_id: null })));
    return acc;
  }, {});

  const allocateLesson = (request) => {
    const { class_id, subject_id, teacher_id } = request;
    const available = teacherAvailability[teacher_id].find((slot) => !slot.class_id);
    if (!available) {
      return null;
    }
    available.class_id = class_id;
    const lesson = {
      class_id,
      subject_id,
      teacher_id,
      day_of_week: available.day_of_week,
      start_time: available.start_time,
      end_time: available.end_time,
      room: request.room || 'Main Hall'
    };
    timetable.push(lesson);
    teacherLoad[teacher_id] = (teacherLoad[teacher_id] || 0) + 1;
    return lesson;
  };

  scheduleRequests.forEach((request) => {
    allocateLesson(request);
  });

  return {
    timetable,
    teacherLoad,
    unassigned: scheduleRequests.filter((req) => !timetable.find((entry) => entry.class_id === req.class_id && entry.subject_id === req.subject_id && entry.teacher_id === req.teacher_id))
  };
};

const detectConflicts = (timetable) => {
  const conflicts = [];
  const teacherSlots = new Set();
  const classSlots = new Set();

  timetable.forEach((entry) => {
    const teacherKey = `${entry.teacher_id}_${entry.day_of_week}_${entry.start_time}`;
    const classKey = `${entry.class_id}_${entry.day_of_week}_${entry.start_time}`;
    if (teacherSlots.has(teacherKey)) {
      conflicts.push({ entry, reason: 'Teacher overlap' });
    } else {
      teacherSlots.add(teacherKey);
    }
    if (classSlots.has(classKey)) {
      conflicts.push({ entry, reason: 'Class overlap' });
    } else {
      classSlots.add(classKey);
    }
    const lessonDuration = (new Date(`2000-01-01T${entry.end_time}Z`) - new Date(`2000-01-01T${entry.start_time}Z`)) / 60000;
    if (lessonDuration !== LESSON_MINUTES) {
      conflicts.push({ entry, reason: `Invalid lesson duration (${lessonDuration}m)` });
    }
  });

  return conflicts;
};

module.exports = {
  generateTimetable,
  detectConflicts
};

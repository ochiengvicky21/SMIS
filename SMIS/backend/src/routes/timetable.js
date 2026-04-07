const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');
const { generateTimetable, detectConflicts } = require('../services/timetableService');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'teacher', 'student', 'parent']), async (req, res, next) => {
  try {
    const class_id = req.query.class_id;
    const school_id = req.user.school_id;
    const query = supabase.from('timetables').select('*').eq('school_id', school_id);
    if (class_id) query.eq('class_id', class_id);
    const { data, error } = await query;
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/generate', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { class_id, scheduleRequests } = req.body;
    const school_id = req.user.school_id;
    const { data: subjectsData, error: subjectError } = await supabase.from('subjects').select('*').eq('school_id', school_id);
    if (subjectError) throw subjectError;
    const { data: teachersData, error: teacherError } = await supabase.from('users').select('*').in('id', scheduleRequests.map((req) => req.teacher_id));
    if (teacherError) throw teacherError;

    const generated = generateTimetable({ classes: [class_id], subjects: subjectsData, teachers: teachersData, scheduleRequests });
    const conflicts = detectConflicts(generated.timetable);

    const { data, error } = await supabase.from('timetables').upsert(
      generated.timetable.map((item) => ({ ...item, school_id })),
      { onConflict: 'id' }
    ).select('*');

    if (error) throw error;
    res.json({ message: 'Timetable generated', timetable: data, conflicts, teacherLoad: generated.teacherLoad, unassigned: generated.unassigned });
  } catch (error) {
    next(error);
  }
});

router.post('/conflicts', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { timetable } = req.body;
    const conflicts = detectConflicts(timetable);
    res.json({ conflicts });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

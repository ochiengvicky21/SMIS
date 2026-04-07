const express = require('express');
const { body, validationResult } = require('express-validator');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'teacher', 'parent', 'super_admin']), async (req, res, next) => {
  try {
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('students').select('*, users(full_name, email), classes(name)').eq('school_id', school_id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post(
  '/',
  requireRole(['admin', 'assistant_admin']),
  body('email').isEmail(),
  body('full_name').notEmpty(),
  body('class_id').optional().isUUID(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { email, full_name, class_id, admission_number, enrollment_year } = req.body;
      const school_id = req.user.school_id;
      const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
        email,
        password: 'ChangeMe123!',
        email_confirm: true
      });
      if (authError) throw authError;

      const { data: userRecord, error: userError } = await supabase.from('users').insert([{
        auth_id: authUser.user.id,
        school_id,
        full_name,
        email
      }]).select('*').single();
      if (userError) throw userError;

      const { data: student } = await supabase.from('students').insert([
        {
          user_id: userRecord.id,
          school_id,
          class_id,
          admission_number,
          enrollment_year,
          metadata: {}
        }
      ]).select('*').single();

      const { data: studentRole } = await supabase.from('roles').select('*').eq('key', 'student').single();
      if (studentRole) {
        await supabase.from('user_roles').insert([{ user_id: userRecord.id, role_id: studentRole.id }]);
      }

      res.status(201).json(student);
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;

const express = require('express');
const { body, validationResult } = require('express-validator');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'teacher', 'super_admin']), async (req, res, next) => {
  try {
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('parents').select('*, users(full_name, email), students(admission_number)').eq('school_id', school_id);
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
  body('child_id').isUUID(),
  body('relationship').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { email, full_name, child_id, relationship } = req.body;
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

      const { data: parent } = await supabase.from('parents').insert([
        {
          user_id: userRecord.id,
          school_id,
          child_id,
          relationship
        }
      ]).select('*').single();

      const { data: role } = await supabase.from('roles').select('*').eq('key', 'parent').single();
      if (role) {
        await supabase.from('user_roles').insert([{ user_id: userRecord.id, role_id: role.id }]);
      }

      res.status(201).json(parent);
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;

const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'super_admin']), async (req, res, next) => {
  try {
    const schoolId = req.user.school_id;
    const { data, error } = await supabase.from('users').select('*').eq('school_id', schoolId);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { email, full_name, role_key } = req.body;
    const schoolId = req.user.school_id;
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({ email, password: 'ChangeMe123!', email_confirm: true });
    if (authError) throw authError;

    const { data: user } = await supabase.from('users').insert([
      { auth_id: authUser.user.id, email, full_name, school_id: schoolId }
    ]).select('*').single();

    const { data: role } = await supabase.from('roles').select('*').eq('key', role_key).single();
    await supabase.from('user_roles').insert([{ user_id: user.id, role_id: role.id }]);

    res.status(201).json({ user, role });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

const express = require('express');
const { body, validationResult } = require('express-validator');
const supabase = require('../services/supabaseClient');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/signup',
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('school_name').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password, school_name } = req.body;
      const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true
      });

      if (authError) {
        return res.status(400).json({ error: authError.message });
      }

      const { data: school } = await supabase.from('schools').insert([
        { name: school_name, status: 'pending' }
      ]).select('*').single();

      await supabase.from('users').insert([
        {
          auth_id: authUser.user.id,
          school_id: school.id,
          full_name: req.body.full_name || email,
          email
        }
      ]);

      res.status(201).json({ message: 'School signup request submitted', school });
    } catch (error) {
      next(error);
    }
  }
);

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(401).json({ error: error.message });
    res.json({ session: data.session, user: data.user });
  } catch (error) {
    next(error);
  }
});

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('users')
      .select('id, full_name, email, phone, avatar_url, school_id, user_roles(role_id, roles(key, name)))')
      .eq('auth_id', req.user.auth_id)
      .single();
    if (error) throw error;

    const roles = (data.user_roles || []).map((userRole) => userRole.roles?.key).filter(Boolean);
    res.json({ ...data, roles, role: roles[0] || 'user' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

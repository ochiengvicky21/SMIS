const express = require('express');
const { body, validationResult } = require('express-validator');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'teacher', 'student', 'parent']), async (req, res, next) => {
  try {
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('classes').select('*').eq('school_id', school_id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post(
  '/',
  requireRole(['admin', 'assistant_admin']),
  body('name').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const school_id = req.user.school_id;
      const { name, section, grade } = req.body;
      const { data, error } = await supabase.from('classes').insert([{ school_id, name, section, grade }]).select('*').single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;

const express = require('express');
const { body, validationResult } = require('express-validator');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'super_admin', 'parent', 'teacher']), async (req, res, next) => {
  try {
    const schoolId = req.user.school_id;
    const { data, error } = await supabase.from('payments').select('*').eq('school_id', schoolId);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post(
  '/',
  requireRole(['admin', 'assistant_admin']),
  body('student_id').notEmpty(),
  body('amount').isNumeric(),
  body('term').notEmpty(),
  body('year').isInt(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { student_id, amount, term, year, fee_type } = req.body;
      const school_id = req.user.school_id;
      const { data, error } = await supabase.from('payments').insert([
        { school_id, student_id, amount, paid_amount: 0, term, year, fee_type }
      ]).select('*').single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  }
);

router.post('/record', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { payment_id, paid_amount, payment_reference } = req.body;
    const { data, error } = await supabase.from('payments').update({ paid_amount, payment_reference, status: 'paid', payment_date: new Date().toISOString() }).eq('id', payment_id).select('*').single();
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['super_admin']), async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('schools').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.get('/requests', requireRole(['super_admin']), async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('schools').select('*').eq('status', 'pending');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/approve/:schoolId', requireRole(['super_admin']), async (req, res, next) => {
  try {
    const { schoolId } = req.params;
    const { data, error } = await supabase.from('schools').update({ status: 'active' }).eq('id', schoolId).select('*').single();
    if (error) throw error;
    res.json({ message: 'School approved', school: data });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

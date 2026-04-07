const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'super_admin']), async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('roles').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

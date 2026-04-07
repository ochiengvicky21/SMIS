const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');

const router = express.Router();

router.get('/routes', requireRole(['admin', 'assistant_admin', 'driver']), async (req, res, next) => {
  try {
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('transport_routes').select('*').eq('school_id', school_id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/routes', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { name, stops } = req.body;
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('transport_routes').insert([{ school_id, name, stops }]).select('*').single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/buses', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { plate_number, capacity, driver_id } = req.body;
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('buses').insert([{ school_id, plate_number, capacity, driver_id }]).select('*').single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/assign', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { bus_id, route_id, student_id } = req.body;
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('bus_assignments').insert([{ school_id, bus_id, route_id, student_id }]).select('*').single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/logs', requireRole(['driver']), async (req, res, next) => {
  try {
    const { route_id, mileage, issue, status } = req.body;
    const school_id = req.user.school_id;
    const driver_id = req.user.id;
    const { data, error } = await supabase.from('driver_logs').insert([{ school_id, driver_id, route_id, mileage, issue, status }]).select('*').single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

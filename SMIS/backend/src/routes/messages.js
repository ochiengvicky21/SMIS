const express = require('express');
const { requireRole } = require('../middleware/auth');
const supabase = require('../services/supabaseClient');
const { sendSMS } = require('../services/smsService');

const router = express.Router();

router.get('/', requireRole(['admin', 'assistant_admin', 'teacher', 'driver']), async (req, res, next) => {
  try {
    const school_id = req.user.school_id;
    const { data, error } = await supabase.from('messages').select('*').eq('school_id', school_id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireRole(['admin', 'assistant_admin']), async (req, res, next) => {
  try {
    const { target_role, audience, subject, body, send_immediately = false, provider = 'twilio' } = req.body;
    const school_id = req.user.school_id;
    const sender_id = req.user.id;

    const messageRecord = {
      school_id,
      sender_id,
      target_role,
      audience,
      subject,
      body,
      status: send_immediately ? 'sent' : 'queued'
    };

    const { data: stored, error: storeError } = await supabase.from('messages').insert([messageRecord]).select('*').single();
    if (storeError) throw storeError;

    let provider_response = null;
    if (send_immediately) {
      const recipients = Array.isArray(audience) ? audience : [audience];
      const responses = [];
      for (const recipient of recipients) {
        const response = await sendSMS({
          provider,
          apiKey: process.env.SMS_PROVIDER_API_KEY,
          from: process.env.SMS_PROVIDER_SENDER,
          to: recipient,
          message: `${subject}\n${body}`
        });
        responses.push(response);
      }
      provider_response = { responses };
      await supabase.from('messages').update({ provider_response, sent_at: new Date().toISOString(), status: 'sent' }).eq('id', stored.id);
    }

    res.status(201).json({ message: 'Message queued', stored, provider_response });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

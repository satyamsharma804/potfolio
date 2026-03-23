const express = require('express');
const { ContactMessage } = require('../models/index');
const r = express.Router();

// POST /api/contact — save message to MongoDB
r.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: 'All fields required' });

    const msg = await ContactMessage.create({ name, email, subject, message });
    console.log(`📩 New message from ${name} <${email}>`);
    res.status(201).json({ success: true, message: 'Message received!', data: msg });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET /api/contact — view all messages
r.get('/', async (req, res) => {
  try { res.json(await ContactMessage.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = r;

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/projects',      require('./routes/projects'));
app.use('/api/skills',        require('./routes/skills'));
app.use('/api/education',     require('./routes/education'));
app.use('/api/achievements',  require('./routes/achievements'));
app.use('/api/certifications',require('./routes/certifications'));
app.use('/api/contact',       require('./routes/contact'));
app.use('/api/profile',       require('./routes/profile'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Server running' }));

// Connect MongoDB & start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
    // Seed DB on first run
    require('./seed');
  })
  .catch(err => console.error('❌ MongoDB error:', err));

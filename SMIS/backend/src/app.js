require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pino = require('pino');
const { authMiddleware } = require('./middleware/auth');
const authRoutes = require('./routes/auth');
const schoolsRoutes = require('./routes/schools');
const usersRoutes = require('./routes/users');
const paymentsRoutes = require('./routes/payments');
const transportRoutes = require('./routes/transport');
const timetableRoutes = require('./routes/timetable');
const messagesRoutes = require('./routes/messages');
const classesRoutes = require('./routes/classes');
const subjectsRoutes = require('./routes/subjects');
const studentsRoutes = require('./routes/students');
const parentsRoutes = require('./routes/parents');
const rolesRoutes = require('./routes/roles');

const logger = pino({ prettyPrint: true });
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/schools', authMiddleware, schoolsRoutes);
app.use('/api/users', authMiddleware, usersRoutes);
app.use('/api/payments', authMiddleware, paymentsRoutes);
app.use('/api/transport', authMiddleware, transportRoutes);
app.use('/api/timetable', authMiddleware, timetableRoutes);
app.use('/api/messages', authMiddleware, messagesRoutes);
app.use('/api/classes', authMiddleware, classesRoutes);
app.use('/api/subjects', authMiddleware, subjectsRoutes);
app.use('/api/students', authMiddleware, studentsRoutes);
app.use('/api/parents', authMiddleware, parentsRoutes);
app.use('/api/roles', authMiddleware, rolesRoutes);

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

module.exports = app;

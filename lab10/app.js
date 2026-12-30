const express = require('express');
const courses = require('./routes/courses');

const app = express();
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/courses', courses);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError'
      || err.status === 400) {
    return res.status(400).json({ error: 'Invalid course data or ID' });
  }
  res.status(500).json({ error: 'Server error' });
});

module.exports = app;

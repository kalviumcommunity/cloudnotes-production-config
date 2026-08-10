// CloudNotes minimal Express application.
// This app only exists to give the configuration exercise some realistic
// context. It is NOT broken. Do not modify it to complete the assignment.
const express = require('express');
const config = require('./config');

const app = express();

// Root route - confirms the application is running.
app.get('/', (req, res) => {
  res.type('text/plain').send('CloudNotes Running');
});

// Health check route - used by load balancers / uptime checks.
app.get('/health', (req, res) => {
  res.type('text/plain').send('OK');
});

// Only start listening when run directly (keeps tests/imports clean).
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`${config.appName} running on port ${config.port}`);
  });
}

module.exports = app;

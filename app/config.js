// CloudNotes application configuration.
// The application reads its port from the VM configuration file so that the
// running app and the simulated cloud configuration stay in sync.
const fs = require('fs');
const path = require('path');

// Load the VM configuration (contains the application port).
const vmConfigPath = path.join(__dirname, '..', 'config', 'vm-config.json');
const vmConfig = JSON.parse(fs.readFileSync(vmConfigPath, 'utf8'));

module.exports = {
  // Fall back to 8080 if the port is not set for any reason.
  port: vmConfig.applicationPort || 8080,
  appName: 'CloudNotes',
};

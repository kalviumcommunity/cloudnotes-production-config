// Validates config/database-config.json for the CloudNotes managed database.
// This configuration is already correct - the validator confirms it so the
// student can see a fully passing area.
const { loadConfig, line, header } = require('./lib');

// Intended (correct) database values for CloudNotes.
const EXPECTED = {
  engine: 'postgres',
  instance: 'cloudnotes-db',
  database: 'cloudnotes',
  host: 'cloudnotes-db.internal',
  credentialsSource: 'environment',
};

function validateDatabase() {
  const db = loadConfig('database-config.json');
  const failures = [];

  header('CloudNotes Managed Database Configuration');

  const checks = [
    ['Cloud SQL engine', db.engine === EXPECTED.engine],
    ['Instance', db.instance === EXPECTED.instance],
    ['Database name', db.database === EXPECTED.database],
    ['Connection host', db.host === EXPECTED.host],
    // Credentials must come from the environment, never hard-coded in source.
    ['Credentials source', db.credentialsSource === EXPECTED.credentialsSource],
  ];

  for (const [label, ok] of checks) {
    line(label, ok);
    if (!ok) failures.push(label);
  }

  console.log('');
  if (failures.length === 0) {
    console.log('Database configuration: PASS');
    return true;
  }

  if (failures.includes('Credentials source')) {
    console.log('Credentials must be sourced from the environment,');
    console.log('never hard-coded in application source code.');
  }
  console.log('');
  console.log('Action:');
  console.log('Update config/database-config.json to match the intended');
  console.log('CloudNotes managed database settings.');
  return false;
}

if (require.main === module) {
  process.exit(validateDatabase() ? 0 : 1);
}

module.exports = validateDatabase;

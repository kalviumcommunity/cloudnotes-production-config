// Validates config/storage-config.json for the CloudNotes assets bucket
// and its lifecycle policy.
const { loadConfig, line, header } = require('./lib');

// Intended (correct) storage values for CloudNotes.
const EXPECTED = {
  bucket: 'cloudnotes-assets',
  location: 'asia-south1',
  lifecycleEnabled: true,
  deleteAfterDays: 30,
};

function validateStorage() {
  const st = loadConfig('storage-config.json');
  const lc = st.lifecycle || {};
  const failures = [];

  header('CloudNotes Cloud Storage Configuration');

  const checks = [
    ['Bucket', st.bucket === EXPECTED.bucket],
    ['Location', st.location === EXPECTED.location],
    ['Lifecycle enabled', lc.enabled === EXPECTED.lifecycleEnabled],
    ['Lifecycle retention', lc.deleteAfterDays === EXPECTED.deleteAfterDays],
  ];

  for (const [label, ok] of checks) {
    line(label, ok);
    if (!ok) failures.push(label);
  }

  console.log('');
  if (failures.length === 0) {
    console.log('Cloud Storage configuration: PASS');
    return true;
  }

  if (failures.includes('Lifecycle retention')) {
    console.log(`Expected lifecycle retention: ${EXPECTED.deleteAfterDays} days`);
    console.log(`Found: ${lc.deleteAfterDays} days`);
  }
  console.log('');
  console.log('Action:');
  console.log('Update config/storage-config.json so the lifecycle policy');
  console.log('retains objects for the intended number of days.');
  return false;
}

if (require.main === module) {
  process.exit(validateStorage() ? 0 : 1);
}

module.exports = validateStorage;

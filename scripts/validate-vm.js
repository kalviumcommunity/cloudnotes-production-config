// Validates config/vm-config.json against the intended CloudNotes VM setup.
const { loadConfig, line, header } = require('./lib');

// Intended (correct) values for the CloudNotes VM.
const EXPECTED = {
  name: 'cloudnotes-vm',
  machineType: 'e2-micro',
  network: 'cloudnotes-vpc',
  subnet: 'cloudnotes-subnet',
  applicationPort: 8080,
};

function validateVm() {
  const cfg = loadConfig('vm-config.json');
  const failures = [];

  header('CloudNotes VM Configuration');

  const checks = [
    ['VM name', cfg.name, EXPECTED.name],
    ['Machine type', cfg.machineType, EXPECTED.machineType],
    ['VPC network', cfg.network, EXPECTED.network],
    ['Subnet', cfg.subnet, EXPECTED.subnet],
    ['Application port', cfg.applicationPort, EXPECTED.applicationPort],
  ];

  for (const [label, found, expected] of checks) {
    const ok = found === expected;
    line(label, ok);
    if (!ok) failures.push({ label, found, expected });
  }

  console.log('');
  if (failures.length === 0) {
    console.log('VM configuration: PASS');
    return true;
  }

  // Explain each failure so the student knows exactly what to inspect.
  for (const f of failures) {
    console.log(`Expected ${f.label.toLowerCase()}: ${f.expected}`);
    console.log(`Found: ${f.found}`);
  }
  console.log('');
  console.log('Action:');
  console.log('Update config/vm-config.json so the values above match the');
  console.log('intended CloudNotes VM, then run the validator again.');
  return false;
}

// Allow this file to be run directly and to be imported by validate-all.
if (require.main === module) {
  process.exit(validateVm() ? 0 : 1);
}

module.exports = validateVm;

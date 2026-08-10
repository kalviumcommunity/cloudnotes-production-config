// Validates config/firewall-config.json for correct application access and
// a least-privilege posture (no unnecessary open ports, restricted SSH).
const { loadConfig, line, header } = require('./lib');

// Intended (correct) firewall values for CloudNotes.
const EXPECTED = {
  name: 'cloudnotes-allow-web',
  target: 'cloudnotes-vm',
  protocol: 'tcp',
  port: 8080,
};

function validateFirewall() {
  const fw = loadConfig('firewall-config.json');
  const failures = [];

  header('CloudNotes Firewall Configuration');

  // SSH must NOT be open to the whole internet (least privilege).
  const sshRestricted = fw.ssh && fw.ssh.source !== '0.0.0.0/0';
  // Only the application port and SSH should be reachable.
  const noExtraPorts = Array.isArray(fw.extraOpenPorts) && fw.extraOpenPorts.length === 0;

  const checks = [
    ['Firewall name', fw.name === EXPECTED.name],
    ['Target VM', fw.target === EXPECTED.target],
    ['Protocol', fw.protocol === EXPECTED.protocol],
    ['Application port', fw.port === EXPECTED.port],
    ['SSH access policy', sshRestricted],
    ['Unnecessary ports', noExtraPorts],
  ];

  for (const [label, ok] of checks) {
    line(label, ok);
    if (!ok) failures.push(label);
  }

  console.log('');
  if (failures.length === 0) {
    console.log('Firewall configuration: PASS');
    return true;
  }

  if (failures.includes('Application port')) {
    console.log(`Expected application port: ${EXPECTED.port}`);
    console.log(`Found: ${fw.port}`);
  }
  if (failures.includes('SSH access policy')) {
    console.log('SSH must be restricted to a trusted source, not 0.0.0.0/0.');
  }
  if (failures.includes('Unnecessary ports')) {
    console.log('Remove unnecessary open ports to follow least privilege.');
  }
  console.log('');
  console.log('Action:');
  console.log('Update config/firewall-config.json so the CloudNotes');
  console.log('application port is reachable without opening extra access.');
  return false;
}

if (require.main === module) {
  process.exit(validateFirewall() ? 0 : 1);
}

module.exports = validateFirewall;

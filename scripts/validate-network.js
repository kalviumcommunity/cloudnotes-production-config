// Validates config/network-config.json and checks that the VM's subnet
// actually belongs to the intended VPC network.
const { loadConfig, line, header } = require('./lib');

// Intended (correct) values for the CloudNotes VPC network.
const EXPECTED = {
  network: 'cloudnotes-vpc',
  subnet: 'cloudnotes-subnet',
  region: 'asia-south1',
};

function validateNetwork() {
  const net = loadConfig('network-config.json');
  const vm = loadConfig('vm-config.json');
  const failures = [];

  header('CloudNotes Network Configuration');

  const checks = [
    ['VPC network', net.network, EXPECTED.network],
    ['Subnet', net.subnet, EXPECTED.subnet],
    ['Region', net.region, EXPECTED.region],
  ];

  for (const [label, found, expected] of checks) {
    const ok = found === expected;
    line(label, ok);
    if (!ok) failures.push({ label, found, expected });
  }

  // Cross-check: the VM must be attached to the subnet that belongs to the VPC.
  const vmMatchesNetwork = vm.subnet === net.subnet && vm.network === net.network;
  line('VM attached to subnet', vmMatchesNetwork);
  if (!vmMatchesNetwork) {
    failures.push({
      label: 'VM attached to subnet',
      found: `${vm.network}/${vm.subnet}`,
      expected: `${net.network}/${net.subnet}`,
    });
  }

  console.log('');
  if (failures.length === 0) {
    console.log('VPC configuration: PASS');
    return true;
  }

  for (const f of failures) {
    console.log(`Expected ${f.label.toLowerCase()}: ${f.expected}`);
    console.log(`Found: ${f.found}`);
  }
  console.log('');
  console.log('Action:');
  console.log('Ensure the VM subnet matches the subnet defined for the');
  console.log('cloudnotes-vpc network, then run the validator again.');
  return false;
}

if (require.main === module) {
  process.exit(validateNetwork() ? 0 : 1);
}

module.exports = validateNetwork;

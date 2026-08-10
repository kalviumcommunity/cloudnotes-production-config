// Runs every CloudNotes validation area and prints a summary.
// Exit code is 1 if any area fails, 0 if all areas pass.
const validateVm = require('./validate-vm');
const validateNetwork = require('./validate-network');
const validateFirewall = require('./validate-firewall');
const validateStorage = require('./validate-storage');
const validateDatabase = require('./validate-database');

console.log('========================================');
console.log(' CloudNotes Module 2 Validation');
console.log('========================================');
console.log('');

// Each validator prints its own detailed output; capture the pass/fail result.
const results = [
  ['VM Configuration', validateVm()],
  ['Network Configuration', validateNetwork()],
  ['Firewall Configuration', validateFirewall()],
  ['Storage Configuration', validateStorage()],
  ['Database Configuration', validateDatabase()],
];

console.log('');
console.log('========================================');
console.log(' Summary');
console.log('========================================');
console.log('');

for (const [label, ok] of results) {
  console.log(`${label.padEnd(24)} ${ok ? 'PASS' : 'FAIL'}`);
}

const allPass = results.every(([, ok]) => ok);

console.log('');
console.log('----------------------------------------');
if (allPass) {
  console.log('All CloudNotes configuration checks PASS');
} else {
  const failed = results.filter(([, ok]) => !ok).length;
  console.log(`${failed} CloudNotes configuration area(s) FAIL`);
}
console.log('----------------------------------------');

process.exit(allPass ? 0 : 1);

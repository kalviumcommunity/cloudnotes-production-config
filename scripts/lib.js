// Shared helpers for the CloudNotes validation scripts.
// Keeps terminal output consistent and screenshot-friendly.
const fs = require('fs');
const path = require('path');

// Read and parse a JSON config file from the config/ directory.
function loadConfig(fileName) {
  const filePath = path.join(__dirname, '..', 'config', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

// Print a "label ......... PASS/FAIL" style line, padded for alignment.
function line(label, ok) {
  const status = ok ? 'PASS' : 'FAIL';
  console.log(`${label.padEnd(24)} ${status}`);
}

// Print a header block.
function header(title) {
  console.log(title);
  console.log('-'.repeat(title.length));
}

module.exports = { loadConfig, line, header };

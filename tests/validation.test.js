// Automated checks for the CloudNotes assignment.
// These tests pass once all three configuration errors are fixed.
const { test } = require('node:test');
const assert = require('node:assert');

const validateVm = require('../scripts/validate-vm');
const validateNetwork = require('../scripts/validate-network');
const validateFirewall = require('../scripts/validate-firewall');
const validateStorage = require('../scripts/validate-storage');
const validateDatabase = require('../scripts/validate-database');
const app = require('../app/server');

test('VM configuration is valid', () => {
  assert.strictEqual(validateVm(), true);
});

test('Network configuration is valid', () => {
  assert.strictEqual(validateNetwork(), true);
});

test('Firewall configuration is valid', () => {
  assert.strictEqual(validateFirewall(), true);
});

test('Storage configuration is valid', () => {
  assert.strictEqual(validateStorage(), true);
});

test('Database configuration is valid', () => {
  assert.strictEqual(validateDatabase(), true);
});

test('CloudNotes app responds on / and /health', async () => {
  const server = app.listen(0);
  const port = server.address().port;
  try {
    const root = await fetch(`http://127.0.0.1:${port}/`);
    assert.strictEqual(await root.text(), 'CloudNotes Running');

    const health = await fetch(`http://127.0.0.1:${port}/health`);
    assert.strictEqual(await health.text(), 'OK');
  } finally {
    server.close();
  }
});

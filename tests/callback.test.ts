import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCallback } from '../lib/validation.ts';

function form(overrides: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ name: ' Ahad ', phone: '+۹۸ (۹۱۲) ٣٤٥-٦٧٨٩', message: ' Please call me. ', ...overrides })) data.set(key, value);
  return data;
}

test('Persian and Arabic digits form a callable number', () => {
  assert.deepEqual(parseCallback(form()), { name: 'Ahad', phone: '+989123456789', message: 'Please call me.' });
});

test('rejects unusable contact data before saving', () => {
  for (const [field, value] of [['name', ' '], ['phone', 'tel:+989123456789'], ['phone', '123456'], ['phone', '1234567890123456'], ['message', 'x'.repeat(2001)]] as const) {
    assert.deepEqual(parseCallback(form({ [field]: value })), { error: field });
  }
});

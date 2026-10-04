import test from 'node:test';
import assert from 'node:assert/strict';
import { serializeBrief } from '../src/brief.js';

test('a local brief carries selected services and trims fields', () => {
  const text = serializeBrief({ name: ' Mira ', email: ' mira@example.test ', message: ' A new studio website. ', services: ['Web design', 'Brand & strategy'] });
  assert.doesNotMatch(text, /local draft, not sent/);
  assert.match(text, /Name: Mira\nEmail: mira@example.test/);
  assert.match(text, /Selected services: Web design, Brand & strategy/);
  assert.ok(text.endsWith('A new studio website.'));
});
test('personal details are optional, without fabricated defaults', () => {
  const text = serializeBrief({ message: 'I am exploring a new direction.' });
  assert.doesNotMatch(text, /Name:|Email:/);
  assert.match(text, /Selected services: Not yet decided/);
});
test('repeated selections are deduplicated and blank selections ignored', () => {
  const text = serializeBrief({ services: ['Web design', ' ', 'Web design'] });
  assert.equal((text.match(/Web design/g) || []).length, 1);
});

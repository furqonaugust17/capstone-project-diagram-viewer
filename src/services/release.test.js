import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRelease } from './release.js';

const feed = 'https://files.test/releases/latest.json';
const json = {
  versionName: '1.0.0',
  apkUrl: 'https://files.test/releases/a.apk',
  sizeBytes: 66811327,
  sha256: 'a'.repeat(64),
  releasedAt: '2026-12-05T00:00:00Z',
  notes: ['Rilis pertama'],
};

test('reads a release', () => {
  const release = parseRelease(json, feed);
  assert.equal(release.version, '1.0.0');
  assert.equal(release.sizeMb, 64);
});

test('never offers a download from elsewhere or incomplete data', () => {
  for (const bad of [
    { apkUrl: 'https://evil.test/a.apk' },
    { apkUrl: 'http://files.test/a.apk' },
    { apkUrl: 'javascript:alert(1)' },
    { sha256: 'abc' },
    { sizeBytes: 0 },
    { versionName: '' },
  ]) {
    assert.throws(() => parseRelease({ ...json, ...bad }, feed), JSON.stringify(bad));
  }
});

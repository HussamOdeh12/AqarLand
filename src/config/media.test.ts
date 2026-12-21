import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MEDIA_SLOTS } from './media';

test('every MediaSlot has a valid id, aspectRatio, alt text, and existing local image when kind=image', () => {
  const entries = Object.values(MEDIA_SLOTS);
  assert.ok(entries.length >= 15);

  for (const slot of entries) {
    assert.ok(slot.id.length > 0, 'slot id required');
    assert.match(slot.aspectRatio, /^\d+\/\d+$/, `invalid aspect ratio for ${slot.id}`);
    assert.ok(slot.altEn.length > 5, `altEn missing for ${slot.id}`);
    assert.ok(slot.altAr.length > 5, `altAr missing for ${slot.id}`);
    if (slot.kind === 'image') {
      assert.ok(slot.src && slot.src.startsWith('/images/'), `src must be local for ${slot.id}`);
      const fullPath = path.join(process.cwd(), 'public', slot.src.replace(/^\//, ''));
      assert.ok(fs.existsSync(fullPath), `missing image file for ${slot.id}: ${fullPath}`);
    }
  }
});

// Run with: node test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
const k = new Function(fs.readFileSync(new URL('projects/kit.js', import.meta.url), 'utf8') + ';return{iso,day,plus,workdays,overlaps,contrast,csv,esc}')();
assert.equal(k.iso(k.day('2026-12-29')), '2026-12-29');
assert.equal(k.plus('2026-12-31', 1), '2027-01-01');
assert.equal(k.plus('2028-02-28', 1), '2028-02-29');
assert.equal(k.workdays('2026-12-25', '2026-12-28'), 2);            // Fri and Mon, weekend skipped
assert.equal(k.workdays('2026-12-26', '2026-12-27'), 0);
assert.ok(k.overlaps({ from: '2026-01-01', to: '2026-01-05' }, { from: '2026-01-05', to: '2026-01-06' }));
assert.ok(!k.overlaps({ from: '2026-01-01', to: '2026-01-04' }, { from: '2026-01-05', to: '2026-01-06' }));
assert.equal(k.contrast([0, 0, 0], [255, 255, 255]), 21);
assert.equal(k.csv([['a"b', '=1+1', -5]]), `"a""b","'=1+1","-5"`);
assert.equal(k.esc('<b>"'), '&#60;b&#62;&#34;');
console.log('All checks passed');

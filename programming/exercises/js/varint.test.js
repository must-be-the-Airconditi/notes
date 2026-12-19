const test = require('node:test');
const assert = require('node:assert');
const { encode, decode } = require('./varint');

const cases = [0, 1, 127, 128, 255, 300, 25565, 2097151, 2147483647, 4294967295];
for (const n of cases) {
  test('roundtrip ' + n, () => {
    const b = encode(n);
    assert.deepStrictEqual(decode(b), { value: n, bytes: b.length });
  });
}
test('known encodings', () => {
  assert.deepStrictEqual([...encode(0)], [0x00]);
  assert.deepStrictEqual([...encode(127)], [0x7f]);
  assert.deepStrictEqual([...encode(128)], [0x80, 0x01]);
  assert.deepStrictEqual([...encode(25565)], [0xdd, 0xc7, 0x01]);
});
test('rejects truncation and overflow', () => {
  assert.throws(() => decode(Buffer.from([0x80])), /truncated/);
  assert.throws(() => decode(Buffer.from([0xff, 0xff, 0xff, 0xff, 0xff, 0x01])), /too long/);
  assert.throws(() => encode(-1), /out of range/);
  assert.throws(() => encode(2 ** 32), /out of range/);
});

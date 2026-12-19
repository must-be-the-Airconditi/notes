// VarInt（Minecraft 协议同款）：每字节 7 位，最高位为延续位，最多 5 字节。
function encode(value) {
  if (!Number.isInteger(value) || value < 0 || value > 0xFFFFFFFF) throw new RangeError('out of range: ' + value);
  const out = [];
  do {
    let b = value & 0x7f;
    value >>>= 7;
    if (value !== 0) b |= 0x80;
    out.push(b);
  } while (value !== 0);
  return Buffer.from(out);
}

function decode(buf, offset = 0) {
  let value = 0, shift = 0, i = offset;
  for (;;) {
    if (i >= buf.length) throw new RangeError('truncated VarInt');
    const b = buf[i++];
    value |= (b & 0x7f) << shift;
    if ((b & 0x80) === 0) return { value: value >>> 0, bytes: i - offset };
    shift += 7;
    if (shift >= 35) throw new RangeError('VarInt too long');
  }
}

module.exports = { encode, decode };

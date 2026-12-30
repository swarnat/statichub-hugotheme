// xorshift32: kleiner Zufallsgenerator mit Startzahl
export default function random(seed) {
  let s = Math.imul(seed + 1, 0x9e3779b1) | 0 || 1;
  const next = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  for (let i = 0; i < 8; i++) next();
  return next;
}

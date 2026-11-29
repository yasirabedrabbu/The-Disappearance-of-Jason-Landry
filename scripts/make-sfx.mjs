import fs from "node:fs";

const SR = 44100;
fs.mkdirSync("public/sfx", {recursive: true});

let seed = 1337;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

const wav = (name, data) => {
  const buf = Buffer.alloc(44 + data.length * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + data.length * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(data.length * 2, 40);
  data.forEach((v, i) => buf.writeInt16LE(Math.max(-1, Math.min(1, v)) * 32767 | 0, 44 + i * 2));
  fs.writeFileSync(`public/sfx/${name}.wav`, buf);
};
const make = (sec, fn) => Array.from({length: Math.floor(SR * sec)}, (_, i) => fn(i / SR, i));

const sweepNoise = (sec, f0, f1, env) => {
  let y = 0;
  return make(sec, (t) => {
    const k = t / sec;
    const fc = f0 + (f1 - f0) * k;
    const a = 1 - Math.exp((-2 * Math.PI * fc) / SR);
    y += a * (rnd() - y);
    return y * env(k) * 3;
  });
};

// lengths must match LEN in src/sfx.tsx
wav("whoosh", sweepNoise(0.8, 300, 5000, (k) => Math.sin(Math.PI * k) ** 1.5 * 0.8));
wav("riser", sweepNoise(3.0, 200, 7000, (k) => k ** 2 * 0.7 * Math.min(1, (1 - k) * 12 + 0.2)));
wav("hit", make(1.4, (t) => {
  const f = 38 + 90 * Math.exp(-t * 14);
  return (Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 3.2) + rnd() * Math.exp(-t * 40) * 0.5) * 0.95;
}));
wav("tick", make(0.2, (t) => (Math.sin(2 * Math.PI * 1800 * t) * 0.6 + rnd() * 0.15) * Math.exp(-t * 60)));

// dark ambient drone, 60 s, seamless loop
const L = 60;
const partials = [[55, 0.5, 3], [55.25, 0.4, 2], [82.5, 0.28, 1], [110.5, 0.2, 3], [165, 0.1, 2], [220.5, 0.05, 1]];
wav("drone", make(L, (t) => {
  let v = 0;
  for (const [f, a, lfo] of partials) v += Math.sin(2 * Math.PI * f * t) * a * (0.65 + 0.35 * Math.sin((2 * Math.PI * lfo * t) / L));
  return v * 0.35;
}));
console.log("sfx written to public/sfx");
import fs from "node:fs";
import path from "node:path";

const sampleRate = 22050;
const seconds = 30;
const count = sampleRate * seconds;
const out = path.resolve("public/audio");
fs.mkdirSync(out, {recursive: true});

const clamp = (x) => Math.max(-0.98, Math.min(0.98, x));
const smooth = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const noise = (n) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
const env = (t, start, attack, end) => {
  if (t < start || t > end) return 0;
  return smooth((t - start) / attack) * (1 - smooth((t - (end - 0.6)) / 0.6));
};

const tracks = {
  room_tone: (t, n) => 0.012 * (0.55 * Math.sin(2 * Math.PI * 57 * t) + 0.22 * Math.sin(2 * Math.PI * 91 * t) + 0.23 * noise(n) * Math.sin(Math.PI * Math.min(1, t / 30))),
  breath: (t, n) => {
    const e = env(t, 0.5, 1.15, 5.6) + env(t, 6.2, 1.25, 11.1) + env(t, 12.0, 1.35, 16.0);
    const filtered = 0.62 * noise(n) + 0.25 * Math.sin(2 * Math.PI * 118 * t) + 0.13 * Math.sin(2 * Math.PI * 240 * t);
    return 0.075 * e * filtered;
  },
  glass_clink: (t) => {
    const x = t - 6.22;
    if (x < 0) return 0;
    const e = Math.exp(-x * 5.6);
    return x > 2.8 ? 0 : 0.24 * e * (Math.sin(2 * Math.PI * 1830 * x) + 0.38 * Math.sin(2 * Math.PI * 2710 * x));
  },
  glass_resonance: (t) => {
    const x = t - 11.15;
    if (x < 0 || x > 9.5) return 0;
    const e = Math.exp(-x * 0.52);
    return 0.11 * e * (Math.sin(2 * Math.PI * 612 * x) + 0.52 * Math.sin(2 * Math.PI * 918 * x) + 0.23 * Math.sin(2 * Math.PI * 1237 * x));
  },
  pad_music: (t) => {
    const e = smooth((t - 10.6) / 3.0) * (1 - smooth((t - 26.7) / 2.4));
    const chord = Math.sin(2 * Math.PI * 110 * t) + 0.62 * Math.sin(2 * Math.PI * 164.81 * t) + 0.44 * Math.sin(2 * Math.PI * 220 * t) + 0.22 * Math.sin(2 * Math.PI * 329.63 * t);
    const slowBreath = 0.82 + 0.18 * Math.sin(2 * Math.PI * 0.07 * t);
    return 0.045 * e * slowBreath * chord / 2.28;
  }
};

const writeWav = (name, fn) => {
  const dataBytes = count * 2;
  const wav = Buffer.alloc(44 + dataBytes);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + dataBytes, 4); wav.write("WAVE", 8);
  wav.write("fmt ", 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22); wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write("data", 36); wav.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < count; i++) {
    const sample = Math.round(clamp(fn(i / sampleRate, i)) * 32767);
    wav.writeInt16LE(sample, 44 + i * 2);
  }
  fs.writeFileSync(path.join(out, name + ".wav"), wav);
};

for (const [name, fn] of Object.entries(tracks)) {
  writeWav(name, fn);
  process.stdout.write(`generated ${name}.wav\n`);
}

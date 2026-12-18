// audio.js — tiny WebAudio synth: card snap, chain chime, win flourish. No audio files.
let ctx = null;
function tone(freq, at, dur, type = "sine", gain = 0.12) {
  if (!ctx) return;
  const osc = ctx.createOscillator(), amp = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + at); osc.stop(ctx.currentTime + at + dur);
}
export function unlockAudio() {
  if (!ctx && typeof AudioContext !== "undefined") ctx = new AudioContext();
  if (ctx && ctx.state === "suspended") ctx.resume();
}
export function playSound(kind) {
  unlockAudio();
  if (kind === "snap") { tone(220, 0, 0.09, "square", 0.06); tone(660, 0.05, 0.12); }
  if (kind === "chain") [523, 659, 784].forEach((f, i) => tone(f, i * 0.08, 0.18));
  if (kind === "hurt") tone(130, 0, 0.25, "sawtooth", 0.09);
  if (kind === "win") [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.35));
  if (kind === "loss") [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.18, 0.4, "triangle"));
}

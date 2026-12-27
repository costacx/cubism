// stage.js: the canvas, the stop-motion clock and the capture hook.
export const W = 720, H = 1280;   // scene units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot, for planes that snap into place */
export const snap = (t, start, dur = 0.5) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
/** 0 -> 1 -> 0 between start and start + dur */
export const bump = (t, start, dur) => Math.sin(Math.PI * ramp(t, start, dur));

/** paint(g, t) redraws the whole picture for one pose. poses: pictures per second. sounds: [[second, type, volume]] */
export async function run({ paint, dur = 8, poses = 12, sounds = [], grain = 0.06 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / W;
  await Promise.all([document.fonts.load("40px 'Archivo Black'"), document.fonts.load('800 40px Poppins')]);
  const c = document.createElement('canvas'); c.width = w; c.height = h; document.body.appendChild(c); const g = c.getContext('2d');
  // canvas weave, made once and laid over every pose
  const weave = document.createElement('canvas'); weave.width = weave.height = 256; const q = weave.getContext('2d'), d = q.createImageData(256, 256); let a = 9;
  for (let i = 0; i < 65536; i++) { a = (a * 16807) % 2147483647; const x = i % 256, y = i >> 8, v = (x % 4 < 2 ? 1 : -1) * (y % 4 < 2 ? 1 : -1) * 0.55 + (a / 2147483647 - 0.5) * 1.4; d.data.set([v > 0 ? 255 : 30, v > 0 ? 246 : 16, v > 0 ? 225 : 6, Math.min(255, Math.abs(v) * 255 * grain)], i * 4); } q.putImageData(d, 0, 0);
  const cloth = g.createPattern(weave, 'repeat');
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; g.setTransform(S, 0, 0, S, 0, 0); paint(g, pose / poses); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = cloth; g.fillRect(0, 0, w, h); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw();
  window.__stage = { dur, poses, sounds, restart, advance: (s) => { t += s; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}

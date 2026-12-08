/**
 * Home page backgrounds: one drawn scene per section, handed over with depth
 * as the reader scrolls. Everything is 2D canvas line work in the survey /
 * drafting vocabulary of the site.
 *
 *   hero     drawing fragments that drift in three parallax layers
 *   work     cipher tunnel: frames of hex code that decrypt near the cursor
 *   about    ridgelines with fog and a hatched moon
 *   skills   triangulation network with signal pulses and a bearing readout
 *   journey  topographic map (the section draws its own route)
 *   contact  first light: rays rise over a wireframe horizon
 */

export type SceneName = "hero" | "work" | "about" | "skills" | "journey" | "contact";

export type Palette = {
  bg: string;
  raise: string;
  strong: string;
  mid: string;
  pale: string;
  ink: string;
  acc: string;
  dark: boolean;
};

/** What a scene gets each frame. */
export type SceneState = {
  a: number; // opacity, 0..1 (hand-over)
  yOff: number; // vertical hand-over offset in px
  lp: number; // scroll distance into the section in px (parallax driver)
  local: number; // 0..1 progress through the section
};

export type Pointer = { x: number; y: number; px: number; py: number };
export type Click = { x: number; y: number };

// ── helpers ──────────────────────────────────────────────────────────────
function mkNoise(seed: number) {
  const p = new Uint8Array(512);
  let s = seed;
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const f = (t: number) => t * t * (3 - 2 * t);
  const g = (x: number, y: number) => p[p[x & 255] + (y & 255)] / 255;
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = f(x - xi), v = f(y - yi);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
const N = mkNoise(42);
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

const hex = (h: string) => {
  const s = h.replace("#", "");
  const n = parseInt(s.length === 3 ? s.replace(/./g, "$&$&") : s, 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const rgbCache = new Map<string, number[]>();
const rgba = (h: string, a: number) => {
  let c = rgbCache.get(h);
  if (!c) rgbCache.set(h, (c = hex(h)));
  return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a)})`;
};
const mix = (a: string, b: string, k: number) => {
  const x = hex(a), y = hex(b);
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(",")})`;
};

// ── the engine ───────────────────────────────────────────────────────────
type Fragment = {
  x: number; y: number; l: number; type: string; rot: number; s: number;
  ox: number; oy: number; vx: number; vy: number; n: number; spin: number;
};
type Station = { x: number; y: number; l: number; fixed: boolean; sx: number; sy: number };
type Packet = { rail: number; u: number; z: number };

const HEX = "0123456789abcdef";
const PLAIN = "INA UNSEEN ATTACKS ZEROVPN KYT "; // the featured projects, decrypted in the Work tunnel
const hsh = (a: number, b: number) => ((a * 73856093) ^ (b * 19349663)) >>> 0;

export class Scenes {
  W = 0;
  H = 0;
  t = 0;
  /** frame step relative to the 30 fps the scenes were tuned at (1 = one 30 fps frame) */
  step = 1;
  light = 1; // 1 = full scene, <1 = lighter scene for phones
  C!: Palette;
  M: Pointer = { x: 0, y: 0, px: -9999, py: -9999 };
  clicks: Click[] = [];
  private FR: Fragment[] = [];
  private ST: Station[] = [];
  private pulses: { e: [Station, Station]; k: number }[] = [];
  private PK: Packet[] = [];
  private motes = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), v: 0.2 + Math.random() * 0.6, s: 0.6 + Math.random() * 1.4 }));
  private ridgeFill: string[] = [];

  constructor(private ctx: CanvasRenderingContext2D) {}

  setPalette(C: Palette) {
    this.C = C;
    // six ridge bands from the raised tone down into the page colour
    this.ridgeFill = Array.from({ length: 6 }, (_, i) => mix(C.dark ? "#21415f" : C.strong, C.bg, i / 5));
  }

  resize(W: number, H: number) {
    this.W = W;
    this.H = H;
    const types = ["circle", "dim", "iso", "section", "ruler", "arc", "cross"];
    const k = this.light;
    this.FR = [];
    for (let i = 0; i < Math.round(((W * H) / 24000) * 3 * k); i++)
      this.FR.push({
        x: Math.random() * W, y: Math.random() * H * 2.4, l: i % 3, type: types[i % types.length],
        rot: (Math.random() - 0.5) * 0.8, s: 0.7 + Math.random() * 0.8, ox: 0, oy: 0, vx: 0, vy: 0,
        n: Math.round(20 + Math.random() * 480), spin: (Math.random() - 0.5) * 0.4,
      });
    this.ST = [];
    for (let l = 0; l < 3; l++)
      for (let i = 0; i < Math.round(((W * H) / (l === 2 ? 7000 : 5200)) * k); i++)
        this.ST.push({ x: Math.random() * W, y: Math.random() * H * 2.4, l, fixed: false, sx: 0, sy: 0 });
  }

  clear() {
    this.ctx.fillStyle = this.C.bg;
    this.ctx.fillRect(0, 0, this.W, this.H);
  }

  draw(name: SceneName, st: SceneState) {
    if (st.a <= 0.002) return;
    switch (name) {
      case "hero": return this.fragments(st);
      case "work": return this.tunnel(st);
      case "about": return this.ridges(st);
      case "skills": return this.tri(st);
      case "journey": return this.topo(st);
      case "contact": return this.dawn(st);
    }
  }

  // ── hero: drawing fragments ────────────────────────────────────────────
  private glyph(f: Fragment & { sx: number; sy: number; r: number }, a: number, hot: boolean) {
    const { ctx, C } = this;
    ctx.save();
    ctx.translate(f.sx, f.sy);
    ctx.rotate(f.r);
    ctx.scale(f.s, f.s);
    const col = rgba(hot ? C.acc : C.mid, a);
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 1 / f.s;
    ctx.font = "11px 'Archivo Variable', Archivo, sans-serif";
    ctx.beginPath();
    switch (f.type) {
      case "circle":
        ctx.arc(0, 0, 26, 0, 7); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.moveTo(0, -36); ctx.lineTo(0, 36); ctx.stroke();
        ctx.fillText("Ø" + (f.n / 10).toFixed(1), 30, -28);
        break;
      case "dim":
        ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.moveTo(-60, -8); ctx.lineTo(-60, 8); ctx.moveTo(60, -8); ctx.lineTo(60, 8);
        ctx.moveTo(-52, -4); ctx.lineTo(-60, 0); ctx.lineTo(-52, 4); ctx.moveTo(52, -4); ctx.lineTo(60, 0); ctx.lineTo(52, 4); ctx.stroke();
        ctx.fillText(f.n + " mm", -16, -6);
        break;
      case "iso": {
        const p = [[0, -22], [26, -9], [0, 4], [-26, -9]];
        ctx.moveTo(p[0][0], p[0][1]);
        p.forEach((q) => ctx.lineTo(q[0], q[1]));
        ctx.closePath();
        ctx.moveTo(-26, -9); ctx.lineTo(-26, 6); ctx.lineTo(0, 19); ctx.lineTo(26, 6); ctx.lineTo(26, -9); ctx.moveTo(0, 4); ctx.lineTo(0, 19); ctx.stroke();
        break;
      }
      case "section":
        ctx.setLineDash([12, 4, 2, 4]); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-50, -14); ctx.lineTo(-56, -8); ctx.moveTo(50, 0); ctx.lineTo(50, -14); ctx.lineTo(44, -8); ctx.stroke();
        ctx.fillText("A", -60, -18); ctx.fillText("A", 52, -18);
        break;
      case "ruler":
        ctx.moveTo(-70, 0); ctx.lineTo(70, 0);
        for (let k = -70; k <= 70; k += 7) { ctx.moveTo(k, 0); ctx.lineTo(k, k % 35 === 0 ? -10 : -5); }
        ctx.stroke();
        break;
      case "arc":
        ctx.arc(0, 0, 34, -0.2, 1.6); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(0.7) * 34, Math.sin(0.7) * 34); ctx.stroke();
        ctx.fillText("R" + (f.n / 20).toFixed(0), 10, 12);
        break;
      case "cross":
        ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.arc(0, 0, 7, 0, 7); ctx.stroke();
        break;
    }
    ctx.restore();
  }

  private fragments(st: SceneState) {
    const { W, H, M, t } = this;
    const sp = [0.1, 0.3, 0.65], al = [0.25, 0.42, 0.7];
    const span = H * 2.4;
    for (let l = 0; l < 3; l++)
      for (const f of this.FR) {
        if (f.l !== l) continue;
        const y = (((f.y - st.lp * sp[l]) % span) + span) % span - H * 0.6;
        const x = f.x + M.x * 30 * (l + 1);
        const dx = x + f.ox - M.px, dy = y + f.oy - M.py, d = Math.hypot(dx, dy) || 1;
        const k = this.step;
        if (d < 160 && l === 2) { f.vx += (dx / d) * 0.6 * k; f.vy += (dy / d) * 0.6 * k; }
        const damp = 0.9 ** k, home = 0.985 ** k;
        f.vx *= damp; f.vy *= damp; f.ox += f.vx * k; f.oy += f.vy * k; f.ox *= home; f.oy *= home;
        const g = { ...f, sx: x + f.ox, sy: y + f.oy + (st.yOff * (l + 1)) / 3, r: f.rot + t * f.spin * 0.1 + st.lp * 0.0004 * (l - 1) };
        if (g.sy > -80 && g.sy < H + 80 && g.sx > -80 && g.sx < W + 80) this.glyph(g, al[l] * st.a, l === 2 && d < 200);
      }
  }

  // ── work: cipher tunnel ────────────────────────────────────────────────
  private tunnel(st: SceneState) {
    const { ctx, C, W, H, M, t } = this;
    const vx = W * 0.62 - M.x * 160, vy = H * 0.45 - M.y * 110 + st.yOff;
    const adv = t * 0.35 + st.lp * 0.0018, ph = adv % 1, base = Math.min(W, H) * 0.9;
    const rings = Math.round(20 * (0.6 + 0.4 * this.light));
    const corners = (z: number) => {
      const s = base / z;
      return [[vx - s * 1.6, vy - s], [vx + s * 1.6, vy - s], [vx + s * 1.6, vy + s], [vx - s * 1.6, vy + s]];
    };
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = rings; i >= 0; i--) {
      const z = 0.6 + i - ph;
      if (z < 0.55) continue;
      const c = corners(z), a = clamp(1 - z / (rings + 1)) * st.a, ring = i + Math.floor(adv);
      if (ring % 3 === 0) {
        ctx.strokeStyle = rgba(C.mid, a * 0.45);
        ctx.lineWidth = 1;
        ctx.beginPath();
        c.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.closePath();
        ctx.stroke();
        continue;
      }
      const fs = Math.max(5, Math.min(22, 26 / z));
      ctx.font = `${fs.toFixed(1)}px 'Archivo Variable', Archivo, sans-serif`;
      const step = fs * 1.15;
      let k = 0;
      for (let e = 0; e < 4; e++) {
        const p = c[e], q = c[(e + 1) % 4], n = Math.floor(Math.hypot(q[0] - p[0], q[1] - p[1]) / step);
        for (let j = 0; j < n; j++, k++) {
          const x = p[0] + ((q[0] - p[0]) * j) / n, y = p[1] + ((q[1] - p[1]) * j) / n;
          if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
          const d = Math.hypot(x - M.px, y - M.py);
          let ch = HEX[hsh(ring, k) % 16];
          if (d < 190) {
            const u = d / 190;
            ch = u < 0.5 ? PLAIN[(k + ring * 7) % PLAIN.length] : Math.random() < 0.35 * this.step ? HEX[(Math.random() * 16) | 0] : ch;
            ctx.fillStyle = rgba(C.acc, Math.min(1, a * 1.6) * (1 - u * 0.5));
          } else ctx.fillStyle = rgba(C.mid, a * 0.42);
          ctx.fillText(ch, x, y);
        }
      }
    }
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
    ctx.strokeStyle = rgba(C.mid, 0.35 * st.a);
    ctx.lineWidth = 1;
    ctx.beginPath();
    const far = corners(rings + 1), nr = corners(0.55);
    for (let k = 0; k < 4; k++) { ctx.moveTo(far[k][0], far[k][1]); ctx.lineTo(nr[k][0], nr[k][1]); }
    ctx.stroke();
    const Z = rings + 1;
    if (Math.random() < 0.18 * this.step) this.PK.push({ rail: (Math.random() * 4) | 0, u: Math.random(), z: Z });
    for (const _ of this.clicks.splice(0)) for (let k = 0; k < 28; k++) this.PK.push({ rail: k % 4, u: Math.random(), z: Z - Math.random() * 3 });
    ctx.lineWidth = 1.6;
    for (let i = this.PK.length - 1; i >= 0; i--) {
      const p = this.PK[i];
      p.z -= 0.18 * (1 + (Z - p.z) * 0.06) * this.step;
      if (p.z < 0.6) { this.PK.splice(i, 1); continue; }
      const c = corners(p.z), a = c[p.rail], b = c[(p.rail + 1) % 4];
      const c2 = corners(p.z + 0.5), a2 = c2[p.rail], b2 = c2[(p.rail + 1) % 4];
      ctx.strokeStyle = rgba(C.acc, Math.min(1, (1 - p.z / Z) * 1.4) * st.a);
      ctx.beginPath();
      ctx.moveTo(a[0] + (b[0] - a[0]) * p.u, a[1] + (b[1] - a[1]) * p.u);
      ctx.lineTo(a2[0] + (b2[0] - a2[0]) * p.u, a2[1] + (b2[1] - a2[1]) * p.u);
      ctx.stroke();
    }
    ctx.lineWidth = 1;
  }

  // ── about: ridgelines and fog ──────────────────────────────────────────
  private ridgeY(i: number, x: number, st: SceneState) {
    const { H, M } = this;
    return (
      H * (0.6 + i * 0.08) + st.yOff * (0.3 + i * 0.15) - Math.min(st.lp, H * 2.2) * 0.3 * (0.04 + i * 0.06) -
      (N(x * 0.0016 * (1 + i * 0.25) + i * 13, i * 3.1) + N(x * 0.006 + i * 7, i) * 0.25) * H * (0.22 - i * 0.015) +
      (M.y * 30 * (i + 1)) / 6
    );
  }

  private ridges(st: SceneState) {
    const { ctx, W } = this;
    ctx.globalAlpha = st.a;
    if (W >= 760) this.moon(st);
    this.ridgeBands(st);
    ctx.globalAlpha = 1;
  }

  private moon(st: SceneState) {
    const { ctx, C, W, H, M } = this;
    const mx = W * 0.78 + M.x * -10, my = H * 0.18 - st.lp * 0.02 + st.yOff * 0.2;
    ctx.strokeStyle = rgba(C.pale, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(mx, my, 46, 0, 7); ctx.stroke();
    ctx.save();
    ctx.beginPath(); ctx.arc(mx, my, 46, 0, 7); ctx.clip();
    ctx.strokeStyle = rgba(C.pale, 0.25);
    for (let k = -60; k < 60; k += 6) { ctx.beginPath(); ctx.moveTo(mx + k, my - 50); ctx.lineTo(mx + k + 50, my + 50); ctx.stroke(); }
    ctx.restore();
  }

  private ridgeBands(st: SceneState) {
    const { ctx, C, W, H, M, t } = this;
    for (let i = 0; i < 6; i++) {
      const ox = (M.x * 60 * (i + 1)) / 6;
      ctx.fillStyle = this.ridgeFill[i];
      ctx.beginPath();
      ctx.moveTo(-60, H + 60);
      for (let x = -60; x <= W + 60; x += 8) ctx.lineTo(x + ox, this.ridgeY(i, x, st));
      ctx.lineTo(W + 60, H + 60);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(C.mid, 0.3 + i * 0.1);
      ctx.stroke();
      if (i < 5) {
        const fy = this.ridgeY(i, W / 2, st) + 30;
        const g = ctx.createLinearGradient(0, fy - 40, 0, fy + 60);
        g.addColorStop(0, rgba(C.pale, 0));
        g.addColorStop(0.5, rgba(C.pale, 0.05));
        g.addColorStop(1, rgba(C.pale, 0));
        ctx.fillStyle = g;
        ctx.fillRect(-((t * 8 * (i + 1)) % 200), fy - 40, W + 400, 100);
      }
    }
    ctx.globalAlpha = 1;
  }

  // ── skills: triangulation ──────────────────────────────────────────────
  private tri(st: SceneState) {
    const { ctx, C, H, M } = this;
    const sp = [0.12, 0.3, 0.6], span = H * 2.4;
    const pts: Station[] = [];
    for (const s of this.ST) {
      const y = (((s.y - st.lp * sp[s.l]) % span) + span) % span - H * 0.5 + (st.yOff * (s.l + 1)) / 3;
      const x = s.x + M.x * 40 * (s.l + 1);
      s.sx = x; s.sy = y;
      if (y < -20 || y > H + 20) continue;
      ctx.fillStyle = s.fixed ? rgba(C.acc, st.a) : rgba(s.l === 2 ? C.pale : C.mid, [0.45, 0.65, 0.95][s.l] * st.a);
      ctx.beginPath(); ctx.arc(x, y, [1, 1.5, 2.2][s.l], 0, 7); ctx.fill();
      if (s.l === 2) pts.push(s);
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(C.strong, 0.6 * st.a);
    ctx.beginPath();
    const edges: [Station, Station][] = [];
    for (const a of pts) {
      const nb = pts.filter((b) => b !== a).map((b) => [b, Math.hypot(a.sx - b.sx, a.sy - b.sy)] as const).sort((p, q) => p[1] - q[1]).slice(0, 2);
      for (const [b, d] of nb) if (d < 230) { ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); edges.push([a, b]); }
    }
    ctx.stroke();
    if (edges.length && Math.random() < 0.25 * this.light * this.step) this.pulses.push({ e: edges[(Math.random() * edges.length) | 0], k: 0 });
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      p.k += 0.025 * this.step;
      if (p.k > 1) { this.pulses.splice(i, 1); continue; }
      const [a, b] = p.e;
      ctx.fillStyle = rgba(C.acc, (1 - p.k) * st.a);
      ctx.beginPath(); ctx.arc(a.sx + (b.sx - a.sx) * p.k, a.sy + (b.sy - a.sy) * p.k, 2.2, 0, 7); ctx.fill();
    }
    for (const c of this.clicks.splice(0)) {
      let best: Station | null = null, bd = 1e9;
      for (const s of pts) { const d = Math.hypot(s.sx - c.x, s.sy - c.y); if (d < bd) { bd = d; best = s; } }
      if (best) best.fixed = !best.fixed;
    }
    const dist = (s: Station) => Math.hypot(s.sx - M.px, s.sy - M.py);
    const near = pts.filter((s) => dist(s) < 230).sort((a, b) => dist(a) - dist(b)).slice(0, 7);
    for (let i = 0; i < near.length; i++)
      for (let j = i + 1; j < near.length; j++) {
        const a = near[i], b = near[j], d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d > 200) continue;
        ctx.strokeStyle = rgba(C.acc, 0.55 * (1 - d / 200) * st.a);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
    if (near[0]) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = rgba(C.acc, 0.6 * st.a);
      ctx.beginPath(); ctx.moveTo(M.px, M.py); ctx.lineTo(near[0].sx, near[0].sy); ctx.stroke();
      ctx.setLineDash([]);
      const ang = ((Math.atan2(near[0].sx - M.px, M.py - near[0].sy) * 180) / Math.PI + 360) % 360;
      ctx.fillStyle = rgba(C.acc, st.a);
      ctx.font = "11px 'Archivo Variable', Archivo, sans-serif";
      ctx.fillText(`${ang.toFixed(1)}°  ${Math.round(dist(near[0]))} m`, M.px + 10, M.py + 18);
    }
    const fx = pts.filter((s) => s.fixed);
    if (fx.length > 1) {
      ctx.strokeStyle = rgba(C.acc, 0.45 * st.a);
      ctx.beginPath();
      fx.forEach((s, i) => (i ? ctx.lineTo(s.sx, s.sy) : ctx.moveTo(s.sx, s.sy)));
      ctx.stroke();
    }
  }

  // ── journey: topographic map with the route ────────────────────────────
  private topo(st: SceneState) {
    const { ctx, C, W, H, M } = this;
    const PEAKS = [[0.3, 0.3, 9], [0.12, 0.65, 11], [0.45, 0.72, 8], [0.62, 0.2, 6], [0.88, 0.85, 7]];
    const sh = -st.lp * 0.12 + st.yOff;
    ctx.lineWidth = 1;
    ctx.font = "10px 'Archivo Variable', Archivo, sans-serif";
    for (const [px, py, n] of PEAKS) {
      const cx = px * W + M.x * -40, cy = py * H + sh;
      const lift = Math.max(0, 1 - Math.hypot(cx - M.px, cy - M.py) / 260);
      for (let k = 1; k <= n; k++) {
        const r = k * 22 * (1 + lift * 0.12);
        // kept faint: the journey section draws its own route over this map
        ctx.strokeStyle = rgba(k % 5 === 0 ? C.pale : C.mid, (k % 5 === 0 ? 0.3 : 0.16) * st.a);
        ctx.beginPath();
        for (let a = 0; a <= 6.3; a += 0.12) {
          const rr = r * (1 + (N(Math.cos(a) * 1.3 + px * 9, Math.sin(a) * 1.3 + k * 0.18) - 0.5) * 0.55);
          const x = cx + Math.cos(a) * rr * 1.25, y = cy + Math.sin(a) * rr;
          a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.fillStyle = rgba(C.pale, 0.4 * st.a);
      ctx.fillText("△ " + (400 + n * 37) + " m", cx + 6, cy - 4);
    }
  }

  // ── contact: first light over a wireframe horizon ──────────────────────
  private dawn(st: SceneState) {
    const { ctx, C, W, H, M, t } = this;
    const rise = clamp(st.local * 1.3);
    const cx = W * 0.5 + M.x * -50, R = Math.max(W, H) * 1.6, top = H * (0.86 - 0.12 * rise) + st.yOff, pcy = top + R;
    const hasPointer = M.px > -999;
    const ca = hasPointer ? Math.atan2(M.py - top, M.px - cx) : -Math.PI / 2;
    const nRays = Math.round(34 * (0.55 + 0.45 * this.light));
    ctx.save();
    ctx.globalCompositeOperation = C.dark ? "lighter" : "source-over";
    const lightK = C.dark ? 1 : 0.7;
    for (let i = 0; i < nRays; i++) {
      const base = -Math.PI / 2 + (i / (nRays - 1) - 0.5) * 2.6 + (N(i * 0.9, t * 0.12) - 0.5) * 0.22;
      const dA = Math.atan2(Math.sin(ca - base), Math.cos(ca - base));
      const pull = hasPointer ? Math.exp(-dA * dA * 6) : 0;
      const ang = base + dA * pull * 0.25, w = 0.012 + N(i * 1.7, t * 0.2) * 0.045, L = H * 1.5;
      const col = i % 3 === 0 ? C.acc : C.pale;
      const al = (0.05 + pull * 0.12) * (0.4 + 0.6 * rise) * st.a * lightK;
      const g = ctx.createLinearGradient(cx, top, cx + Math.cos(ang) * L, top + Math.sin(ang) * L);
      g.addColorStop(0, rgba(col, al));
      g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.lineTo(cx + Math.cos(ang - w) * L, top + Math.sin(ang - w) * L);
      ctx.lineTo(cx + Math.cos(ang + w) * L, top + Math.sin(ang + w) * L);
      ctx.closePath();
      ctx.fill();
    }
    const halo = ctx.createRadialGradient(cx, top, 0, cx, top, H * 0.5);
    halo.addColorStop(0, rgba(C.acc, 0.22 * st.a * (0.5 + 0.5 * rise) * lightK));
    halo.addColorStop(1, rgba(C.acc, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);
    for (const m of this.motes) {
      m.y -= m.v * 0.0012 * this.step;
      if (m.y < 0) m.y = 1;
      const x = m.x * W + M.x * -30 * m.s, y = top - m.y * H * 0.9;
      const inB = Math.exp(-(((x - cx) / (W * 0.25)) ** 2));
      ctx.fillStyle = rgba(C.ink, (0.15 + 0.6 * inB) * m.y * st.a);
      ctx.fillRect(x, y, m.s, m.s);
    }
    ctx.restore();
    // the planet: page-coloured disc with a latitude / longitude wireframe
    ctx.fillStyle = rgba(C.bg, st.a);
    ctx.beginPath(); ctx.arc(cx, pcy, R, 0, 7); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, pcy, R, 0, 7); ctx.clip();
    ctx.lineWidth = 1;
    for (let k = 1; k < 12; k++) {
      const y = top + k * k * 7;
      ctx.strokeStyle = rgba(C.mid, (0.5 - k * 0.03) * st.a);
      ctx.beginPath(); ctx.ellipse(cx, pcy, R, R - (y - top), 0, Math.PI, 2 * Math.PI); ctx.stroke();
    }
    const spin = t * 0.03 + st.lp * 0.0002;
    ctx.strokeStyle = rgba(C.mid, 0.35 * st.a);
    for (let k = -14; k <= 14; k++) {
      const u = k / 14 + ((spin % (1 / 14)) * 14) / 14;
      ctx.beginPath(); ctx.ellipse(cx, pcy, Math.abs(Math.sin(u * 1.2)) * R, R, 0, Math.PI, 2 * Math.PI); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = rgba(C.acc, 0.9 * st.a);
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, pcy, R, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke();
    ctx.lineWidth = 1;
  }
}

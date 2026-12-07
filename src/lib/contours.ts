/** Value noise + marching squares: draws the survey terrain as iso-lines. */

function makeNoise(seed: number) {
  const p = new Uint8Array(512);
  let s = seed;
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const fade = (t: number) => t * t * (3 - 2 * t);
  const g = (x: number, y: number) => p[p[x & 255] + (y & 255)] / 255;
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = fade(x - xi), v = fade(y - yi);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

const noise = makeNoise(42);

export type TerrainState = {
  /** slow drift, seconds-scaled */
  t: number;
  /** elevation offset driven by scroll */
  z: number;
  /** cursor in CSS px, or null */
  mx: number | null;
  my: number | null;
  /** swell strength 0..1 (eased) */
  swell: number;
};

export type TerrainColors = { line: string; index: string; accent: string };

// Segment table for marching squares: edge pairs per case (0 top,1 right,2 bottom,3 left).
const SEGS: number[][][] = [
  [], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 0], [1, 2]], [[0, 2]], [[3, 2]],
  [[2, 3]], [[0, 2]], [[0, 1], [2, 3]], [[1, 2]], [[1, 3]], [[0, 1]], [[0, 3]], [],
];

let field = new Float32Array(0);

export function drawTerrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cell: number,
  st: TerrainState,
  colors: TerrainColors,
) {
  const cols = Math.ceil(w / cell) + 1;
  const rows = Math.ceil(h / cell) + 1;
  if (field.length < cols * rows) field = new Float32Array(cols * rows);
  const sigma = 2 * 170 * 170;

  for (let j = 0; j < rows; j++) {
    const y = j * cell;
    for (let i = 0; i < cols; i++) {
      const x = i * cell;
      let v =
        noise(x * 0.0042 + st.t, y * 0.0042 + st.z) * 0.72 +
        noise(x * 0.011 - st.t * 0.6, y * 0.011 + st.z * 1.7) * 0.24 +
        noise(x * 0.027, y * 0.027) * 0.04;
      if (st.mx !== null && st.my !== null && st.swell > 0.001) {
        const dx = x - st.mx, dy = y - st.my;
        v += 0.3 * st.swell * Math.exp(-(dx * dx + dy * dy) / sigma);
      }
      field[j * cols + i] = v;
    }
  }

  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1;
  const levels = 15;
  for (let L = 0; L < levels; L++) {
    const iso = 0.16 + L * 0.055;
    const isIndex = L % 5 === 2;
    ctx.strokeStyle = isIndex ? colors.index : colors.line;
    ctx.beginPath();
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = field[j * cols + i];
        const b = field[j * cols + i + 1];
        const c = field[(j + 1) * cols + i + 1];
        const d = field[(j + 1) * cols + i];
        const k = (a > iso ? 1 : 0) | (b > iso ? 2 : 0) | (c > iso ? 4 : 0) | (d > iso ? 8 : 0);
        if (k === 0 || k === 15) continue;
        const x = i * cell, y = j * cell;
        const pts = [
          [x + cell * ((iso - a) / (b - a)), y],
          [x + cell, y + cell * ((iso - b) / (c - b))],
          [x + cell * ((iso - d) / (c - d)), y + cell],
          [x, y + cell * ((iso - a) / (d - a))],
        ];
        for (const [s, e] of SEGS[k]) {
          ctx.moveTo(pts[s][0], pts[s][1]);
          ctx.lineTo(pts[e][0], pts[e][1]);
        }
      }
    }
    ctx.stroke();
  }
}

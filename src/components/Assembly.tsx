import { forwardRef } from "react";
import { SITE } from "../data/site";

/**
 * Isometric four-layer drawing. Layer groups carry class "layer" and data-i (0 = top);
 * leaders and labels carry "leader" / "label" so the hero timeline can scrub them.
 */

const CX = 300;
const HW = 190; // half width of the slab
const HH = 95; // half height of the slab
const T = 20; // slab thickness

// (u, v) in [-1, 1] → isometric x, y relative to the slab centre
const iso = (u: number, v: number): [number, number] => [CX + ((u - v) * HW) / 2, ((u + v) * HH) / 2];
const poly = (pts: [number, number][], close = true) =>
  "M" + pts.map(([u, v]) => iso(u, v).map((n) => n.toFixed(1)).join(" ")).join(" L") + (close ? " Z" : "");
const rect = (u0: number, v0: number, u1: number, v1: number) =>
  poly([[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);

const top = rect(-1, -1, 1, 1);
const [lx, ly] = iso(-1, 1);
const [bx, by] = iso(1, 1);
const [rx, ry] = iso(1, -1);
const leftFace = `M${lx} ${ly} L${bx} ${by} L${bx} ${by + T} L${lx} ${ly + T} Z`;
const rightFace = `M${bx} ${by} L${rx} ${ry} L${rx} ${ry + T} L${bx} ${by + T} Z`;

function Motif({ i }: { i: number }) {
  if (i === 0) {
    // Web: two browser windows
    return (
      <g>
        <path d={rect(-0.75, -0.65, 0.05, 0.15)} />
        <path d={poly([[-0.75, -0.45], [0.05, -0.45]], false)} />
        <path d={rect(-0.05, -0.1, 0.72, 0.62)} className="fill-bg" />
        <path d={poly([[-0.05, 0.1], [0.72, 0.1]], false)} />
        <path d={poly([[0.08, 0.25], [0.55, 0.25]], false)} className="stroke-accent" />
        <path d={poly([[0.08, 0.38], [0.4, 0.38]], false)} />
      </g>
    );
  }
  if (i === 1) {
    // Security: nested guard rings around a hatched core
    return (
      <g>
        <path d={rect(-0.72, -0.72, 0.72, 0.72)} />
        <path d={rect(-0.48, -0.48, 0.48, 0.48)} strokeDasharray="6 4" />
        <path d={rect(-0.22, -0.22, 0.22, 0.22)} fill="url(#hatch)" />
        <path d={poly([[0.22, 0], [0.72, 0]], false)} className="stroke-accent" />
      </g>
    );
  }
  if (i === 2) {
    // Networks: nodes and links
    const nodes: [number, number][] = [[-0.6, -0.5], [0.1, -0.65], [0.65, -0.1], [0.3, 0.6], [-0.45, 0.35], [0, 0]];
    const links = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [2, 3], [3, 4]];
    return (
      <g>
        {links.map(([a, b]) => (
          <path key={`${a}-${b}`} d={poly([nodes[a], nodes[b]], false)} className={a === 2 && b === 3 ? "stroke-accent" : undefined} />
        ))}
        {nodes.map(([u, v], k) => {
          const [x, y] = iso(u, v);
          return <ellipse key={k} cx={x} cy={y} rx={9} ry={4.5} className="fill-bg" />;
        })}
      </g>
    );
  }
  // Systems: a chip with pins
  const pins = [-0.3, -0.1, 0.1, 0.3];
  return (
    <g>
      <path d={rect(-0.42, -0.42, 0.42, 0.42)} fill="url(#hatch)" />
      <path d={rect(-0.2, -0.2, 0.2, 0.2)} className="fill-bg stroke-accent" />
      {pins.map((p) => (
        <g key={p}>
          <path d={poly([[p, -0.42], [p, -0.7]], false)} />
          <path d={poly([[p, 0.42], [p, 0.7]], false)} />
          <path d={poly([[-0.42, p], [-0.7, p]], false)} />
          <path d={poly([[0.42, p], [0.7, p]], false)} />
        </g>
      ))}
    </g>
  );
}

/** Layer offsets (top layer first): stacked, and pulled apart along the axis. */
export const ASSEMBLED = [250, 278, 306, 334];
export const EXPLODED = [30, 210, 390, 570];

type Props = { exploded: boolean; selected?: number | null; onSelect?: (i: number) => void };

const Assembly = forwardRef<SVGSVGElement, Props>(function Assembly({ exploded, selected = null, onSelect }, ref) {
  const ys = exploded ? EXPLODED : ASSEMBLED;
  return (
    <svg
      ref={ref}
      viewBox="-20 -150 900 900"
      className="h-full w-full overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinejoin="round"
      role="group"
      aria-label={`Exploded view of four layers: ${SITE.layers.map((l) => l.name).join(", ")}. Select a layer to see its skills and projects.`}
    >
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="0.8" />
        </pattern>
      </defs>
      {/* centre axis */}
      <path d={`M${CX} -130 V740`} strokeDasharray="14 6 3 6" strokeWidth={0.9} opacity={0.45} />
      {/* draw bottom layer first so upper layers occlude it */}
      {[3, 2, 1, 0].map((i) => {
        const layer = SITE.layers[i];
        return (
          <g
            key={i}
            className={`layer${selected === i ? " is-selected" : ""}`}
            data-i={i}
            transform={`translate(0 ${ys[i]})`}
            role="button"
            tabIndex={0}
            aria-pressed={selected === i}
            aria-label={`${layer.name} layer: show its skills and projects`}
            onClick={() => onSelect?.(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.(i);
              }
            }}
          >
            <path d={leftFace} className="fill-raise" />
            <path d={rightFace} className="fill-raise" />
            <path d={top} className="fill-bg" />
            <Motif i={i} />
            <g className="leader" data-i={i} opacity={exploded ? 1 : 0}>
              <path d={`M${rx + 6} ${ry} L${rx + 90} ${ry - 34} H${rx + 118}`} strokeWidth={0.9} />
              <circle cx={rx + 6} cy={ry} r={2.5} className="fill-accent" stroke="none" />
            </g>
            <g className="label" data-i={i} stroke="none" opacity={exploded ? 1 : 0}>
              <text x={rx + 128} y={ry - 30}>
                <tspan className="asm-num fill-accent lettering">{4 - i}</tspan>
                <tspan className="asm-name fill-ink lettering" fontWeight={700} dx="0.45em">
                  {layer.name}
                </tspan>
              </text>
              <text x={rx + 154} y={ry - 4} className="asm-detail fill-soft">
                {layer.detail}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
});

export default Assembly;

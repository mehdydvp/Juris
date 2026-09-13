export type ShapeType = "circle" | "line";

export type GeneratedShape = {
  type: ShapeType;
  x: number;
  y: number;
  size: number;
  rotation: number;
  length: number;
  opacity: number;
  colorIndex: number;
};

export type PatternParams = {
  count: number;
  avgSize: number;
  density: number;
  symmetry: number;
};

export type ColorTheme = {
  id: string;
  name: string;
  background: string;
  accent: string;
  colors: [string, string, string];
};

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: "neon",
    name: "Neon Cyan",
    background: "#0a0a0f",
    accent: "#00f5d4",
    colors: ["#00f5d4", "#7b2cbf", "#ffffff"],
  },
  {
    id: "ember",
    name: "Ember Gold",
    background: "#111111",
    accent: "#f5a623",
    colors: ["#f5a623", "#ff6b35", "#ffd166"],
  },
  {
    id: "violet",
    name: "Electric Violet",
    background: "#0d0d14",
    accent: "#bf5af2",
    colors: ["#bf5af2", "#5e5ce6", "#64d2ff"],
  },
];

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function generatePattern(
  params: PatternParams,
  seed: number,
  width = 800,
  height = 800
): GeneratedShape[] {
  const rng = mulberry32(seed);
  const { count, avgSize, density, symmetry } = params;
  const sym = symmetry / 100;
  const cx = width / 2;
  const cy = height / 2;
  const spread = lerp(1, 0.12, density / 100);
  const shapes: GeneratedShape[] = [];

  for (let i = 0; i < count; i++) {
    const type: ShapeType = rng() > 0.5 ? "circle" : "line";
    const sizeVar = lerp(0.5, 1.5, rng());
    const size = Math.max(1, avgSize * sizeVar);
    const length = size * lerp(1.5, 4, rng());
    const rotation = rng() * 180;
    const opacity = lerp(0.25, 0.95, rng());
    const colorIndex = Math.floor(rng() * 3);

    const qx = rng() * (width / 2) * spread;
    const qy = rng() * (height / 2) * spread;
    const symX = cx + qx;
    const symY = cy - qy;
    const randX = rng() * width;
    const randY = rng() * height;

    const px = lerp(randX, symX, sym);
    const py = lerp(randY, symY, sym);

    const points = [{ x: px, y: py }];

    const mirrors = [
      { x: cx - (px - cx), y: py },
      { x: px, y: cy - (py - cy) },
      { x: cx - (px - cx), y: cy - (py - cy) },
    ];

    for (const mirror of mirrors) {
      if (rng() < sym * 0.85 + 0.1) {
        const jitter = (1 - sym) * 60;
        points.push({
          x: mirror.x + (rng() - 0.5) * jitter,
          y: mirror.y + (rng() - 0.5) * jitter,
        });
      }
    }

    for (const point of points) {
      shapes.push({
        type,
        x: point.x,
        y: point.y,
        size,
        rotation: type === "line" ? rotation + (rng() - 0.5) * (1 - sym) * 90 : 0,
        length,
        opacity,
        colorIndex,
      });
    }
  }

  return shapes;
}

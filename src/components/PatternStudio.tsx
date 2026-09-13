"use client";

import "./pattern-studio.css";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  COLOR_THEMES,
  generatePattern,
  type GeneratedShape,
  type PatternParams,
} from "@/lib/patternGenerator";

const DEFAULT_PARAMS: PatternParams = {
  count: 80,
  avgSize: 18,
  density: 45,
  symmetry: 55,
};

const SLIDERS: {
  key: keyof PatternParams;
  label: string;
  min: number;
  max: number;
}[] = [
  { key: "count", label: "Nombre de formes", min: 10, max: 250 },
  { key: "avgSize", label: "Taille moyenne", min: 4, max: 60 },
  { key: "density", label: "Densité", min: 0, max: 100 },
  { key: "symmetry", label: "Symétrie", min: 0, max: 100 },
];

function PatternSvg({
  shapes,
  theme,
  width,
  height,
}: {
  shapes: GeneratedShape[];
  theme: (typeof COLOR_THEMES)[number];
  width: number;
  height: number;
}) {
  return (
    <svg
      id="pattern-svg"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <rect width={width} height={height} fill={theme.background} />
      {shapes.map((shape, i) => {
        const color = theme.colors[shape.colorIndex];
        if (shape.type === "circle") {
          return (
            <circle
              key={i}
              cx={shape.x}
              cy={shape.y}
              r={shape.size / 2}
              fill={color}
              opacity={shape.opacity}
            />
          );
        }
        const rad = (shape.rotation * Math.PI) / 180;
        const half = shape.length / 2;
        const x1 = shape.x - Math.cos(rad) * half;
        const y1 = shape.y - Math.sin(rad) * half;
        const x2 = shape.x + Math.cos(rad) * half;
        const y2 = shape.y + Math.sin(rad) * half;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={Math.max(1, shape.size * 0.15)}
            strokeLinecap="round"
            opacity={shape.opacity}
          />
        );
      })}
    </svg>
  );
}

export function PatternStudio() {
  const [params, setParams] = useState<PatternParams>(DEFAULT_PARAMS);
  const [themeId, setThemeId] = useState(COLOR_THEMES[0].id);
  const [seed, setSeed] = useState(42);
  const [shapes, setShapes] = useState<GeneratedShape[]>([]);
  const [exporting, setExporting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const theme = COLOR_THEMES.find((t) => t.id === themeId) ?? COLOR_THEMES[0];
  const canvasSize = 800;

  useEffect(() => {
    setShapes(generatePattern(params, seed, canvasSize, canvasSize));
  }, [params, seed]);

  const updateParam = (key: keyof PatternParams, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const randomize = () => {
    setSeed(Math.floor(Math.random() * 1_000_000));
  };

  const exportPng = useCallback(async () => {
    const svg = document.getElementById("pattern-svg");
    if (!svg || exporting) return;

    setExporting(true);
    try {
      const clone = svg.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("width", String(canvasSize));
      clone.setAttribute("height", String(canvasSize));

      const svgData = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = canvasSize;
          canvas.height = canvasSize;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas unavailable"));
            return;
          }
          ctx.drawImage(img, 0, 0);
          canvas.toBlob((pngBlob) => {
            if (!pngBlob) {
              reject(new Error("Export failed"));
              return;
            }
            const link = document.createElement("a");
            link.download = `motif-${seed}.png`;
            link.href = URL.createObjectURL(pngBlob);
            link.click();
            URL.revokeObjectURL(link.href);
            resolve();
          }, "image/png");
        };
        img.onerror = () => reject(new Error("Image load failed"));
        img.src = url;
      });

      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }, [exporting, seed]);

  return (
    <div
      className="min-h-[calc(100vh-4rem)]"
      style={{ background: "#08080c" }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 lg:flex-row lg:gap-8">
        {/* Control panel */}
        <aside className="w-full shrink-0 lg:w-72">
          <div className="sticky top-6 space-y-6">
            <header>
              <p
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: theme.accent }}
              >
                Générateur
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-zinc-100">
                Motifs abstraits
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Cercles &amp; lignes · SVG paramétrique
              </p>
            </header>

            {/* Sliders */}
            <div className="space-y-5 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5 backdrop-blur-sm">
              {SLIDERS.map(({ key, label, min, max }) => (
                <div key={key}>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor={key}
                      className="text-sm text-zinc-400"
                    >
                      {label}
                    </label>
                    <span
                      className="font-mono text-xs tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      {params[key]}
                      {key === "symmetry" && params[key] === 0
                        ? " · aléatoire"
                        : key === "symmetry" && params[key] === 100
                          ? " · miroir"
                          : ""}
                    </span>
                  </div>
                  <input
                    id={key}
                    type="range"
                    min={min}
                    max={max}
                    value={params[key]}
                    onChange={(e) => updateParam(key, Number(e.target.value))}
                    className="pattern-slider w-full"
                    style={{ accentColor: theme.accent }}
                  />
                </div>
              ))}
            </div>

            {/* Color themes */}
            <div className="space-y-3">
              <p className="text-sm text-zinc-400">Palette</p>
              <div className="grid grid-cols-3 gap-2">
                {COLOR_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`group relative overflow-hidden rounded-lg border p-3 transition-all ${
                      themeId === t.id
                        ? "border-opacity-100"
                        : "border-zinc-800 hover:border-zinc-600"
                    }`}
                    style={{
                      borderColor: themeId === t.id ? t.accent : undefined,
                      background: t.background,
                    }}
                    title={t.name}
                  >
                    <div className="flex gap-1">
                      {t.colors.map((c) => (
                        <span
                          key={c}
                          className="h-3 w-3 rounded-full"
                          style={{ background: c }}
                        />
                      ))}
                    </div>
                    <span className="mt-2 block truncate text-[10px] text-zinc-500 group-hover:text-zinc-400">
                      {t.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={randomize}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
              >
                Randomize
              </button>
              <button
                type="button"
                onClick={exportPng}
                disabled={exporting}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:opacity-90 disabled:opacity-50"
                style={{ background: theme.accent }}
              >
                {exporting ? "Export…" : "Exporter en PNG"}
              </button>
            </div>
          </div>
        </aside>

        {/* Display zone */}
        <div
          ref={containerRef}
          className="flex flex-1 items-center justify-center"
        >
          <div
            className="relative w-full overflow-hidden rounded-2xl border border-zinc-800/80 shadow-2xl"
            style={{
              aspectRatio: "1 / 1",
              maxHeight: "calc(100vh - 8rem)",
              boxShadow: `0 0 60px ${theme.accent}15`,
            }}
          >
            <PatternSvg
              shapes={shapes}
              theme={theme}
              width={canvasSize}
              height={canvasSize}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

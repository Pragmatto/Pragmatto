import React, { useEffect, useRef, useState, useCallback } from "react";
import { Snowflake } from "lucide-react";

const STORAGE_KEY = "pragmatto-winter-snow";
const BINS_PER_SURFACE = 28;
const MAX_ACCUMULATION_PX = 6.5;

function getInitialSnowState() {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === "true";
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
  } catch {
    // Ignore storage errors
  }
  return true;
}

export function WinterSnow({ routeKey }) {
  const canvasRef = useRef(null);
  const [snowEnabled, setSnowEnabled] = useState(getInitialSnowState);
  const snowEnabledRef = useRef(snowEnabled);
  const surfacesRef = useRef([]);
  const accumulationMapRef = useRef(new WeakMap());

  useEffect(() => {
    snowEnabledRef.current = snowEnabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(snowEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [snowEnabled]);

  const collectSurfaces = useCallback(() => {
    if (typeof document === "undefined") return;
    const vw = window.innerWidth;
    const candidates = document.querySelectorAll(
      "button:not([data-snow-ignore]), a.inline-flex:not([data-snow-ignore]), .rounded-2xl, .rounded-3xl"
    );
    const list = [];
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.closest("[data-snow-ignore]")) continue;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
        continue;
      }
      const rect = el.getBoundingClientRect();
      // Skip tiny icons or huge full-page wrappers
      if (rect.width < 44 || rect.height < 24 || rect.width > vw * 0.92) {
        continue;
      }
      list.push(el);
      if (!accumulationMapRef.current.has(el)) {
        accumulationMapRef.current.set(el, new Float32Array(BINS_PER_SURFACE));
      }
    }
    surfacesRef.current = list;
  }, []);

  useEffect(() => {
    if (!snowEnabled) return;
    // Wait a tick for new route DOM to settle
    const timer = setTimeout(collectSurfaces, 120);
    window.addEventListener("resize", collectSurfaces);

    const observer = new MutationObserver(() => {
      collectSurfaces();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", collectSurfaces);
      observer.disconnect();
    };
  }, [snowEnabled, routeKey, collectSurfaces]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!snowEnabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const flakeCount = width < 640 ? 65 : 120;

    const createFlake = (randomY = false) => {
      const layer = Math.random(); // 0 = far, 1 = near
      const radius = 1.2 + layer * 2.8;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius,
        speedY: 0.55 + layer * 1.35,
        speedX: (Math.random() - 0.5) * 0.4,
        swayAmp: 0.35 + layer * 0.85,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.45 + layer * 0.48,
        layer,
      };
    };

    const flakes = Array.from({ length: flakeCount }, () => createFlake(true));

    // Gently brush snow off a button/component when hovered or clicked
    const handlePointerBrush = (e) => {
      const target = e.target?.closest?.(
        "button, a.inline-flex, .rounded-2xl, .rounded-3xl"
      );
      if (!target) return;
      const bins = accumulationMapRef.current.get(target);
      if (!bins) return;
      const rect = target.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const centerBin = Math.floor(relX * BINS_PER_SURFACE);
      for (let b = Math.max(0, centerBin - 3); b <= Math.min(BINS_PER_SURFACE - 1, centerBin + 3); b++) {
        bins[b] *= 0.45;
      }
    };

    window.addEventListener("pointermove", handlePointerBrush, { passive: true });
    window.addEventListener("click", handlePointerBrush, { passive: true });

    let frameId;
    let tick = 0;

    const render = () => {
      if (!snowEnabledRef.current) return;
      tick += 1;

      ctx.clearRect(0, 0, width, height);

      // 1. Gather currently visible surface rects once per frame
      const visibleSurfaces = [];
      const surfaceEls = surfacesRef.current;
      for (let i = 0; i < surfaceEls.length; i++) {
        const el = surfaceEls[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > height || rect.width < 44) continue;
        const bins = accumulationMapRef.current.get(el);
        if (!bins) continue;
        visibleSurfaces.push({ el, rect, bins });
      }

      // 2. Update & draw falling snowflakes + detect landing on buttons/components
      const wind = Math.sin(tick * 0.004) * 0.25;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const prevY = f.y;

        f.phase += f.swayFreq;
        f.y += f.speedY;
        f.x += f.speedX + wind + Math.sin(f.phase) * f.swayAmp;

        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        // Check collision with top edge of visible buttons & components
        let landed = false;
        if (f.layer > 0.25) {
          for (let s = 0; s < visibleSurfaces.length; s++) {
            const { rect, bins } = visibleSurfaces[s];
            // Only land on elements visible below the sticky header area
            if (rect.top < 4 || rect.top > height - 10) continue;

            const pad = Math.min(10, rect.width * 0.08);
            if (
              f.x >= rect.left + pad &&
              f.x <= rect.right - pad &&
              prevY <= rect.top + 2 &&
              f.y >= rect.top - 1
            ) {
              const normX = (f.x - rect.left) / rect.width;
              const binIdx = Math.min(
                BINS_PER_SURFACE - 1,
                Math.max(0, Math.floor(normX * BINS_PER_SURFACE))
              );
              // Add snow to hit bin and slightly to neighbors for natural mounding
              const amount = 0.55 + f.radius * 0.22;
              bins[binIdx] = Math.min(MAX_ACCUMULATION_PX, bins[binIdx] + amount);
              if (binIdx > 0) {
                bins[binIdx - 1] = Math.min(MAX_ACCUMULATION_PX, bins[binIdx - 1] + amount * 0.45);
              }
              if (binIdx < BINS_PER_SURFACE - 1) {
                bins[binIdx + 1] = Math.min(MAX_ACCUMULATION_PX, bins[binIdx + 1] + amount * 0.45);
              }
              landed = true;
              break;
            }
          }
        }

        if (landed || f.y > height + 10) {
          const next = createFlake(false);
          flakes[i] = next;
          continue;
        }

        // Draw realistic soft-glow snowflake
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.4);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
        grad.addColorStop(0.55, `rgba(240, 249, 255, ${f.opacity * 0.75})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw live accumulated snow caps along top edge of buttons & components
      for (let s = 0; s < visibleSurfaces.length; s++) {
        const { rect, bins } = visibleSurfaces[s];
        let hasSnow = false;

        // Subtle natural melting over time so snow stays fresh & never glitches
        for (let b = 0; b < BINS_PER_SURFACE; b++) {
          if (bins[b] > 0.05) {
            hasSnow = true;
            bins[b] = Math.max(0, bins[b] - 0.004);
          } else {
            bins[b] = 0;
          }
        }
        if (!hasSnow) continue;

        const inset = Math.min(12, rect.width * 0.06);
        const startX = rect.left + inset;
        const usableWidth = rect.width - inset * 2;
        if (usableWidth <= 10) continue;

        const stepX = usableWidth / (BINS_PER_SURFACE - 1);
        const baseY = rect.top + 1;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(startX, baseY);

        for (let b = 0; b < BINS_PER_SURFACE; b++) {
          const px = startX + b * stepX;
          const py = baseY - bins[b];
          if (b === 0) {
            ctx.lineTo(px, py);
          } else {
            const prevPx = startX + (b - 1) * stepX;
            const prevPy = baseY - bins[b - 1];
            const midX = (prevPx + px) / 2;
            const midY = (prevPy + py) / 2;
            ctx.quadraticCurveTo(prevPx, prevPy, midX, midY);
          }
        }

        ctx.lineTo(startX + usableWidth, baseY);
        ctx.closePath();

        // Soft icy shadow so snow is clearly visible even on white cards/buttons
        ctx.shadowColor = "rgba(14, 165, 233, 0.28)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 1;

        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.fill();

        // Delicate frost rim for crispness on light backgrounds
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(186, 230, 253, 0.7)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
        ctx.restore();
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerBrush);
      window.removeEventListener("click", handlePointerBrush);
    };
  }, [snowEnabled]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[60]"
      />

      <button
        type="button"
        data-snow-ignore="true"
        onClick={() => setSnowEnabled((prev) => !prev)}
        aria-pressed={snowEnabled}
        aria-label={snowEnabled ? "Stop snow effect" : "Start snow effect"}
        className={`fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-lg border transition-all duration-200 cursor-pointer select-none backdrop-blur-md ${
          snowEnabled
            ? "bg-pragmatto-navy/90 text-white border-sky-400/40 hover:bg-pragmatto-navy hover:border-sky-300"
            : "bg-white/95 text-slate-800 border-slate-300 hover:bg-slate-50"
        }`}
      >
        <Snowflake
          className={`w-4 h-4 ${
            snowEnabled ? "text-sky-300 animate-spin" : "text-slate-500"
          }`}
          style={snowEnabled ? { animationDuration: "8s" } : undefined}
        />
        <span>{snowEnabled ? "Stop Snow" : "Start Snow"}</span>
      </button>
    </>
  );
}

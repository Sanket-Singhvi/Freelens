"use client";

import { useEffect, useRef } from "react";

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: [number, number, number];
}

const COLORS: [number, number, number][] = [
  [56, 189, 248], // sky-400
  [14, 165, 233], // sky-500
  [125, 211, 252], // sky-300
  [186, 230, 253], // sky-200
  [2, 132, 199], // sky-600
  [56, 189, 248], // sky-400 again for density
];

function createOrbs(w: number, h: number): Orb[] {
  return COLORS.map((color) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.min(w, h) * (0.18 + Math.random() * 0.14),
    color,
  }));
}

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbsRef = useRef<Orb[]>([]);
  const animRef = useRef<number>(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas!.parentElement!.getBoundingClientRect();
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      canvas!.style.width = `${rect.width}px`;
      canvas!.style.height = `${rect.height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      orbsRef.current = createOrbs(rect.width, rect.height);
    }

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    function draw() {
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;

      // Subtle base gradient (very light)
      ctx!.clearRect(0, 0, w, h);
      const base = ctx!.createLinearGradient(0, 0, 0, h);
      base.addColorStop(0, "rgba(248, 252, 255, 0.95)");
      base.addColorStop(1, "rgba(240, 249, 255, 0.95)");
      ctx!.fillStyle = base;
      ctx!.fillRect(0, 0, w, h);

      time += 0.003;

      // Move & draw orbs
      for (const orb of orbsRef.current) {
        if (!reducedMotion.current) {
          orb.x += orb.vx + Math.sin(time * 1.2 + orb.radius) * 0.3;
          orb.y += orb.vy + Math.cos(time * 0.8 + orb.radius) * 0.3;

          // Bounce off edges softly
          if (orb.x < -orb.radius * 0.4) orb.vx = Math.abs(orb.vx);
          if (orb.x > w + orb.radius * 0.4) orb.vx = -Math.abs(orb.vx);
          if (orb.y < -orb.radius * 0.4) orb.vy = Math.abs(orb.vy);
          if (orb.y > h + orb.radius * 0.4) orb.vy = -Math.abs(orb.vy);
        }

        const [r, g, b] = orb.color;
        const grad = ctx!.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius,
        );
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.25)`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.1)`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx!.fillStyle = grad;
        ctx!.fillRect(
          orb.x - orb.radius,
          orb.y - orb.radius,
          orb.radius * 2,
          orb.radius * 2,
        );
      }

      // Aurora wave bands
      if (!reducedMotion.current) {
        ctx!.save();
        ctx!.globalCompositeOperation = "screen";
        for (let i = 0; i < 3; i++) {
          ctx!.beginPath();
          const yBase = h * (0.15 + i * 0.25);
          ctx!.moveTo(0, yBase);
          for (let x = 0; x <= w; x += 8) {
            const y =
              yBase +
              Math.sin(x * 0.004 + time * 2 + i * 1.8) * 40 +
              Math.sin(x * 0.007 - time * 1.2 + i) * 25;
            ctx!.lineTo(x, y);
          }
          ctx!.lineTo(w, h);
          ctx!.lineTo(0, h);
          ctx!.closePath();

          const waveGrad = ctx!.createLinearGradient(
            0,
            yBase - 60,
            0,
            yBase + 120,
          );
          const alpha = 0.03 + i * 0.01;
          waveGrad.addColorStop(0, `rgba(56, 189, 248, 0)`);
          waveGrad.addColorStop(0.3, `rgba(14, 165, 233, ${alpha})`);
          waveGrad.addColorStop(0.7, `rgba(125, 211, 252, ${alpha * 0.6})`);
          waveGrad.addColorStop(1, `rgba(56, 189, 248, 0)`);
          ctx!.fillStyle = waveGrad;
          ctx!.fill();
        }
        ctx!.restore();
      }

      // Floating dots / particles
      if (!reducedMotion.current) {
        ctx!.save();
        for (let i = 0; i < 30; i++) {
          const px = (Math.sin(time * 0.5 + i * 4.5) * 0.5 + 0.5) * w;
          const py = (Math.cos(time * 0.3 + i * 3.2) * 0.5 + 0.5) * h;
          const pr = 1.2 + Math.sin(time * 2 + i) * 0.8;
          const pa = 0.15 + Math.sin(time + i * 2) * 0.1;
          ctx!.beginPath();
          ctx!.arc(px, py, pr, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(14, 165, 233, ${pa})`;
          ctx!.fill();
        }
        ctx!.restore();
      }

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}

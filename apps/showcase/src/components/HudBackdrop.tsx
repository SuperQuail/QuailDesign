import { useEffect, useRef } from 'react';
import { hexToRgb } from '@super-quail/quail-design';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  drift: number;
  accent: boolean;
}

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Original canvas starfield for the showcase shell. Decorative, reduced-motion aware, never exported as library UI. */
export function HudBackdrop({ accent, mode = 'dark' }: { accent: string; mode?: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const neutralRgb = mode === 'light' ? '60, 72, 88' : '238, 238, 238';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = reducedQuery.matches;
    let frame = 0;
    let timer = 0;
    let lastPaint = -100;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    const [ar, ag, ab] = hexToRgb(accent);
    const accentColor = String(ar) + ', ' + String(ag) + ', ' + String(ab);

    const buildStars = () => {
      const random = seededRandom(417);
      const count = Math.round(Math.min(280, Math.max(100, (width * height) / 6000)));
      stars = Array.from({ length: count }, () => {
        const accentStar = random() < 0.16;
        const bright = random() < 0.08;
        return {
          x: random() * (width + 24) - 12,
          y: random() * height,
          radius: bright ? 1.15 + random() * 0.55 : 0.35 + random() * 0.65,
          alpha: bright ? 0.55 + random() * 0.3 : 0.12 + random() * 0.46,
          phase: random() * Math.PI * 2,
          speed: 0.25 + random() * 0.95,
          drift: (random() - 0.5) * 1.6,
          accent: accentStar,
        };
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildStars();
      paint(performance.now());
    };

    const paint = (now: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const time = now / 1000;
      for (const star of stars) {
        const twinkle = reduced ? 0.85 : 0.62 + 0.38 * Math.sin(time * star.speed + star.phase);
        const x = reduced ? star.x : ((star.x + time * star.drift + width + 24) % (width + 24)) - 12;
        const alpha = star.alpha * twinkle;
        context.beginPath();
        context.fillStyle = star.accent ? 'rgba(' + accentColor + ', ' + alpha.toFixed(3) + ')' : 'rgba(' + neutralRgb + ', ' + alpha.toFixed(3) + ')';
        context.arc(x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();
        if (star.radius > 1.1) {
          context.fillStyle = star.accent ? 'rgba(' + accentColor + ', ' + (alpha * 0.12).toFixed(3) + ')' : 'rgba(' + neutralRgb + ', ' + (alpha * 0.12).toFixed(3) + ')';
          context.beginPath();
          context.arc(x, star.y, star.radius * 3.2, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (reduced) return;
      if (now - lastPaint >= 32) {
        paint(now);
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reduced) paint(performance.now());
      else frame = requestAnimationFrame(tick);
    };

    const onReducedChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      start();
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    reducedQuery.addEventListener('change', onReducedChange);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('resize', resize);
      reducedQuery.removeEventListener('change', onReducedChange);
    };
  }, [accent, neutralRgb]);

  return (
    <div className="hud-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="hud-backdrop__stars" />
      <div className="hud-backdrop__nebula" />
      <div className="hud-backdrop__grid" />
      <div className="hud-backdrop__planet" />
      <div className="hud-backdrop__scanlines" />
      <div className="hud-backdrop__vignette" />
    </div>
  );
}

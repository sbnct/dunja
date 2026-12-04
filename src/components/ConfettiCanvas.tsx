import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface ConfettiHandle {
  shower: () => void;
  burst: () => void;
  spark: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  height: number;
  color: string;
  rotation: number;
  vRot: number;
  opacity: number;
  drag: number;
  gravity: number;
  tiltAngle: number;
  tiltSpeed: number;
  shape: 'rect' | 'circle';
}

const COLORS = [
  '#FB7185', // coral rose
  '#FBBF24', // warm amber gold
  '#38BDF8', // sky blue
  '#A78BFA', // soft iris violet
  '#34D399', // mint green
  '#F472B6', // blush pink
  '#F8FAFC', // crisp pearl
];

export const ConfettiCanvas = forwardRef<ConfettiHandle>(function ConfettiCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ensureRunning = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.tiltAngle += p.tiltSpeed;

        if (p.y > height * 0.82) {
          p.opacity -= 0.025;
        } else if (p.opacity < 1) {
          p.opacity = Math.min(1, p.opacity + 0.08);
        }

        if (p.opacity > 0.02 && p.y < height + 40 && p.x > -60 && p.x < width + 60) {
          next.push(p);

          ctx.save();
          ctx.translate(p.x * dpr, p.y * dpr);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tiltAngle));
          ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, (p.size * dpr) / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(
              (-p.size * dpr) / 2,
              (-p.height * dpr) / 2,
              p.size * dpr,
              p.height * dpr
            );
          }
          ctx.restore();
        }
      }

      particlesRef.current = next;

      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useImperativeHandle(ref, () => ({
    shower: () => {
      if (prefersReducedMotion()) return;
      const w = window.innerWidth;
      const count = 130;
      for (let i = 0; i < count; i++) {
        const size = 6 + Math.random() * 6;
        particlesRef.current.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 260,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 2.4 + Math.random() * 3.8,
          size,
          height: size * (0.45 + Math.random() * 0.45),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          opacity: 0.95,
          drag: 0.992,
          gravity: 0.065,
          tiltAngle: Math.random() * Math.PI,
          tiltSpeed: 0.06 + Math.random() * 0.08,
          shape: Math.random() > 0.2 ? 'rect' : 'circle',
        });
      }
      ensureRunning();
    },
    burst: () => {
      if (prefersReducedMotion()) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const originX = w / 2;
      const originY = h * 0.45;
      const count = 110;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 11;
        const size = 6 + Math.random() * 6;
        particlesRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size,
          height: size * (0.45 + Math.random() * 0.45),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
          opacity: 1,
          drag: 0.965,
          gravity: 0.14,
          tiltAngle: Math.random() * Math.PI,
          tiltSpeed: 0.08 + Math.random() * 0.09,
          shape: Math.random() > 0.25 ? 'rect' : 'circle',
        });
      }
      ensureRunning();
    },
    spark: () => {
      if (prefersReducedMotion()) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const originX = w / 2;
      const originY = h * 0.48;
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const speed = 2.5 + Math.random() * 5.5;
        const size = 4 + Math.random() * 4;
        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 80,
          y: originY + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size,
          height: size * 0.6,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          opacity: 1,
          drag: 0.94,
          gravity: 0.15,
          tiltAngle: Math.random() * Math.PI,
          tiltSpeed: 0.1,
          shape: 'circle',
        });
      }
      ensureRunning();
    },
  }));

  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    return () => {
      window.removeEventListener('resize', syncSize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
});

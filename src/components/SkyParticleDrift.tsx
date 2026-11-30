/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface SkyStar {
  baseX: number;
  baseY: number;
  ox: number;
  oy: number;
  ovx: number;
  ovy: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  life: number;
  maxLife: number;
}

const SKY_COLORS = ["#f8fafc", "#e0f2fe", "#bae6fd", "#7dd3fc", "#c4b5fd"];

export default function SkyParticleDrift() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    const stars: SkyStar[] = [];
    const shooters: ShootingStar[] = [];
    let nextShooterDelay = 30;
    const cursor = { x: -9999, y: -9999, active: false };

    const buildStars = () => {
      stars.length = 0;
      const count = width < 768 ? 45 : 80;
      for (let i = 0; i < count; i++) {
        stars.push({
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          ox: 0,
          oy: 0,
          ovx: 0,
          ovy: 0,
          vx: (Math.random() * 0.18 + 0.05) * (Math.random() < 0.2 ? -1 : 1),
          vy: -(Math.random() * 0.08 + 0.02),
          radius: Math.random() * 1.7 + 0.5,
          baseAlpha: Math.random() * 0.58 + 0.25,
          twinkleSpeed: Math.random() * 0.025 + 0.01,
          phase: Math.random() * Math.PI * 2,
          color: SKY_COLORS[Math.floor(Math.random() * SKY_COLORS.length)],
        });
      }
    };

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    syncSize();
    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(canvas);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const margin = 120;
      if (mx >= -margin && mx <= width + margin && my >= -margin && my <= height + margin) {
        cursor.x = mx;
        cursor.y = my;
        cursor.active = true;
      } else {
        cursor.active = false;
      }
    };

    const onMouseLeave = () => {
      cursor.active = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let tick = 0;
    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const magnetRadius = width < 768 ? 130 : 175;

      // Gentle drifting & twinkling starlight motes + magnetic cursor attraction
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.baseX += s.vx;
        s.baseY += s.vy;

        if (s.baseX > width + 6) s.baseX = -6;
        if (s.baseX < -6) s.baseX = width + 6;
        if (s.baseY < -6) s.baseY = height + 6;
        if (s.baseY > height + 6) s.baseY = -6;

        let px = s.baseX + s.ox;
        let py = s.baseY + s.oy;

        // Magnetic pull only when cursor is near
        if (cursor.active) {
          const dx = cursor.x - px;
          const dy = cursor.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < magnetRadius && dist > 6) {
            const pull = Math.pow(1 - dist / magnetRadius, 1.5) * 1.45;
            s.ovx += (dx / dist) * pull;
            s.ovy += (dy / dist) * pull;
          }
        }

        // Elastic spring back toward natural drifting sky position
        s.ovx += -s.ox * 0.032;
        s.ovy += -s.oy * 0.032;
        s.ovx *= 0.86;
        s.ovy *= 0.86;

        s.ox += s.ovx;
        s.oy += s.ovy;

        px = s.baseX + s.ox;
        py = s.baseY + s.oy;

        const twinkle = 0.55 + 0.45 * Math.sin(tick * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = s.radius > 1.3 ? 8 : 4;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // More frequent, glowing shooting stars in the upper night sky
      nextShooterDelay -= 1;
      if (nextShooterDelay <= 0 && width > 0 && height > 0) {
        nextShooterDelay = Math.floor(Math.random() * 110) + 75;
        const speed = Math.random() * 3 + 6;
        shooters.push({
          x: Math.random() * width * 0.75 + width * 0.15,
          y: Math.random() * height * 0.45 + height * 0.04,
          vx: -speed,
          vy: speed * 0.42,
          length: Math.random() * 85 + 95,
          alpha: 0.98,
          life: 0,
          maxLife: Math.floor(Math.random() * 20) + 32,
        });
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const st = shooters[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        if (st.life >= st.maxLife) {
          shooters.splice(i, 1);
          continue;
        }

        const norm = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / norm) * st.length;
        const tailY = st.y - (st.vy / norm) * st.length;
        const headAlpha = Math.max(0, st.alpha * fade);

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${headAlpha})`);
        grad.addColorStop(0.35, `rgba(125, 211, 252, ${headAlpha * 0.75})`);
        grad.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#7dd3fc";
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright glowing comet head
        ctx.fillStyle = `rgba(255, 255, 255, ${headAlpha})`;
        ctx.shadowBlur = 16;
        ctx.shadowColor = "#e0f2fe";
        ctx.beginPath();
        ctx.arc(st.x, st.y, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (isVisible) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    rafId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute top-0 left-0 right-0 h-[64%] md:h-[54%] pointer-events-none z-[2]"
      style={{
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0) 100%)",
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

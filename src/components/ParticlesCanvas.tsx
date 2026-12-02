/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface FloatingTriangle {
  x: number;
  y: number;
  size: number;
  speed: number;
  angle: number;
  spin: number;
  color: string;
  alpha: number;
}

const COLORS = ["#00f0ff", "#bd00ff", "#ff007f"];

export default function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: -1000, y: -1000 };
    const triangleCount = width < 768 ? 10 : 18;
    const triangles: FloatingTriangle[] = [];

    for (let i = 0; i < triangleCount; i++) {
      triangles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 25 + 15,
        speed: Math.random() * 0.4 + 0.1,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.4 + 0.2,
      });
    }

    const drawTrianglePath = (
      x: number,
      y: number,
      size: number,
      angle: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const theta = angle + (i * Math.PI * 2) / 3;
        const tx = x + Math.cos(theta) * size;
        const ty = y + Math.sin(theta) * size;
        if (i === 0) ctx.moveTo(tx, ty);
        else ctx.lineTo(tx, ty);
      }
      ctx.closePath();
    };

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < triangles.length; i++) {
        const t = triangles[i];
        t.y -= t.speed;
        t.angle += t.spin;

        if (t.y < -t.size * 2) {
          t.y = height + t.size * 2;
          t.x = Math.random() * width;
        }

        const dx = t.x - mouse.x;
        const dy = t.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          const force = (180 - dist) / 180;
          t.x += (dx / dist) * force * 1.2;
          t.y += (dy / dist) * force * 1.2;
        }

        ctx.save();
        ctx.strokeStyle = t.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = t.alpha;
        ctx.shadowBlur = 15;
        ctx.shadowColor = t.color;

        drawTrianglePath(t.x, t.y, t.size, t.angle);
        ctx.stroke();

        drawTrianglePath(t.x, t.y, t.size * 0.3, t.angle + Math.PI);
        ctx.fillStyle = t.color;
        ctx.globalAlpha = t.alpha * 0.25;
        ctx.fill();

        ctx.restore();
      }

      if (isVisible) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible) {
          animationFrameId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="particles-overlay-canvas"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-1"
    />
  );
}

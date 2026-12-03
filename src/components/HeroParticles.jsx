import { useLayoutEffect, useRef, useEffect } from 'react';
import { usePrefersReducedMotion } from '../shared';

const COLORS = ['rgba(88,166,255,', 'rgba(188,140,255,', 'rgba(63,185,80,'];
const LINE = 'rgba(139,148,158,';

export default function HeroParticles() {
  const canvasRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const canvasWidthRef = useRef(0);
  const canvasHeightRef = useRef(0);
  const particlesRef = useRef([]);

  // Atur posisi awal di tengah-layar (bukan 0,0) - fallback kuat
  const initDefaultPosition = () => {
    const rect = canvasRef.current?.getBoundingClientRect();
    // Jika rect.width/height === 0 (biasanya di produk saat CSS belum selesai load),
    // langsung gunakan window.innerHeight sebagai fallback segera, jangan menunggu render selanjutnya
    if (rect) {
      canvasWidthRef.current = rect.width > 0 ? Math.max(1, rect.width) : window.innerWidth;
      canvasHeightRef.current = rect.height > 0 ? Math.max(1, rect.height) : window.innerHeight;
    } else {
      canvasWidthRef.current = window.innerWidth;
      canvasHeightRef.current = window.innerHeight;
    }
  };

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvasWidthRef.current;
    let height = canvasHeightRef.current;
    let particles = [];
    let frame = 0;
    let inView = true;
    const pointer = { x: -9999, y: -9999, active: false };

    // Inisialisasi ukuran dengan fallback yang kuat agar tidak pernah 0x0
    initDefaultPosition();

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Fallback ganda: kalau tetap 0 (sangat jarang di produk), gunakan window
      if (width < 1) width = window.innerWidth;
      if (height < 1) height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desktopMin = 28;
      const desktopMax = 160;
      const mobileFragment = 0.60;
      const mobileMin = 36;

      const count = width < 640
        ? Math.max(mobileMin, Math.round((width * mobileFragment) / 16))
        : Math.max(desktopMin, Math.min(desktopMax, Math.round(width / 16)));

      // Inisialisasi acak: bulir tersebar natural di seluruh canvas
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 0.8 + Math.random() * 1.8,
        color: COLORS[i % COLORS.length],
        life: Math.random(),
      }));
    };

    const draw = (animate) => {
      const w = canvasWidthRef.current;
      const h = canvasHeightRef.current;
      if (w < 1 || h < 1) return;
      ctx.clearRect(0, 0, w, h);

      // Jarak koneksi yang pendek agar bulir terlihat natural
      const linkDist = width < 640 ? Math.max(24, Math.round(width * 0.10)) : Math.max(32, Math.round(width * 0.08));

      // Radius kecil, jangkauan kursor juga pendek
      const cursorRadius = width < 640 ? 110 : 140;
      const cursorForce = 0.00012;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          // Pointer follow: sangat sedikit, jangkauan pendek
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist2 = dx * dx + dy * dy;
          if (pointer.active && dist2 < cursorRadius * cursorRadius && dist2 > 1) {
            p.vx += dx * cursorForce;
            p.vy += dy * cursorForce;
          }
          p.vx *= 0.994;
          p.vy *= 0.994;
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 0.7) {
            p.vx = (p.vx / speed) * 0.7;
            p.vy = (p.vy / speed) * 0.7;
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          p.x = Math.max(1, Math.min(w, p.x));
          p.y = Math.max(1, Math.min(h, p.y));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}0.72)`;
        ctx.fill();
      }

      // Garis koneksi dengan jarak pendek
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `${LINE}${(0.12 * (1 - dist / linkDist)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Jejak kursor dengan jangkauan pendek
      if (pointer.active) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cursorRadius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(88,166,255,${(0.15 * (1 - dist / cursorRadius)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      canvasWidthRef.current = width;
      canvasHeightRef.current = height;
      particlesRef.current = particles;
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const loop = () => {
      if (!inView || document.hidden || reduce) {
        frame = 0;
        return;
      }
      draw(true);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || reduce || !inView || document.hidden) return;
      frame = requestAnimationFrame(loop);
    };

    // ResizeObserver: koreksi ukuran saat window resize atau komponen baru muncul
    useEffect(() => {
      const ro = new ResizeObserver((entries) => {
        if (entries[0]) {
          const { width, height } = entries[0].contentRect;
          canvasWidthRef.current = width > 0 ? Math.max(1, width) : window.innerWidth;
          canvasHeightRef.current = height > 0 ? Math.max(1, height) : window.innerHeight;
          initDefaultPosition();
          build();
          if (reduce) draw(false);
          else start();
        }
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }, []);

    const onResize = () => {
      initDefaultPosition();
      build();
      if (reduce) draw(false);
      else start();
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0 }
      );
      io.observe(canvas);
    }

    build();
    if (reduce) draw(false);
    else start();

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      io?.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}

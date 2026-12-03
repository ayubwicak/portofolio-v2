import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../shared';

const COLORS = ['rgba(88,166,255,', 'rgba(188,140,255,', 'rgba(63,185,80,'];
const LINE = 'rgba(139,148,158,';

/*
 * Ukur ukuran canvas dengan fallback berlapis.
 * offsetWidth/offsetHeight dipakai lebih dulu karena TIDAK dipengaruhi
 * CSS transform/opacity (penyebab utama rect 0x0 saat mount di production).
 */
function measureCanvas(canvas) {
  let w = canvas.offsetWidth;
  let h = canvas.offsetHeight;

  if (w < 1 || h < 1) {
    const rect = canvas.getBoundingClientRect();
    if (w < 1) w = rect.width;
    if (h < 1) h = rect.height;
  }
  if (w < 1 || h < 1) {
    const parent = canvas.parentElement;
    if (parent) {
      if (w < 1) w = parent.offsetWidth;
      if (h < 1) h = parent.offsetHeight;
    }
  }
  if (w < 1) w = window.innerWidth;
  if (h < 1) h = window.innerHeight;

  return { w: Math.max(1, w), h: Math.max(1, h) };
}

export default function HeroParticles() {
  const canvasRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const frameRef = useRef(0);
  const stateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };

    // State internal disimpan di ref agar rapi dan bisa dipakai lintas closure
    const state = {
      width: 0,
      height: 0,
      particles: [],
      inView: true,
    };
    stateRef.current = state;

    let retryId = 0;
    let retries = 0;

    const stop = () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };

    const seedParticles = (w, h) => {
      const mobileMin = 36;
      const desktopMin = 28;
      const desktopMax = 160;
      const mobileFragment = 0.6;

      const count =
        w < 640
          ? Math.max(mobileMin, Math.round((w * mobileFragment) / 16))
          : Math.max(desktopMin, Math.min(desktopMax, Math.round(w / 16)));

      // Semua partikel di-seed di koordinat acak penuh di dalam area canvas.
      state.particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 0.8 + Math.random() * 1.8,
        color: COLORS[i % COLORS.length],
      }));
    };

    const sizeCanvas = (w, h) => {
      state.width = w;
      state.height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /*
     * build() hanya membuat partikel jika ukuran sudah valid.
     * Jika tinggi masih 0 (layout belum siap), jangan seeding dengan tinggi 1
     * karena itu membuat semua partikel menumpuk di garis atas.
     */
    const build = () => {
      const { w, h } = measureCanvas(canvas);

      // Ukuran belum masuk akal -> coba lagi di frame berikutnya.
      if (w < 32 || h < 32) {
        if (retries < 30) {
          retries += 1;
          retryId = requestAnimationFrame(build);
        }
        return;
      }

      retries = 0;
      sizeCanvas(w, h);
      seedParticles(w, h);
      paint(false);
      start();
    };

    const paint = (animate) => {
      const { width: w, height: h, particles } = state;
      if (w < 1 || h < 1 || particles.length === 0) return;

      ctx.clearRect(0, 0, w, h);

      const linkDist =
        w < 640
          ? Math.max(24, Math.round(w * 0.1))
          : Math.max(32, Math.round(w * 0.08));
      const cursorRadius = w < 640 ? 110 : 140;
      const cursorForce = 0.00012;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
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
          p.x = Math.max(1, Math.min(w - 1, p.x));
          p.y = Math.max(1, Math.min(h - 1, p.y));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}0.72)`;
        ctx.fill();
      }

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
            ctx.strokeStyle = `rgba(88,166,255,${(
              0.15 *
              (1 - dist / cursorRadius)
            ).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (!state.inView || document.hidden) {
        frameRef.current = 0;
        return;
      }
      paint(true);
      frameRef.current = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frameRef.current || reduce || !state.inView || document.hidden) return;
      frameRef.current = requestAnimationFrame(loop);
    };

    const onResize = () => {
      const { w, h } = measureCanvas(canvas);
      if (w < 32 || h < 32) return;

      const changed =
        Math.abs(w - state.width) > 2 || Math.abs(h - state.height) > 2;
      if (!changed) return;

      sizeCanvas(w, h);
      // Re-seed hanya jika ukuran berubah signifikan, supaya tidak "melemparkan" partikel
      seedParticles(w, h);
      paint(false);
      start();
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
          state.inView = entry.isIntersecting;
          if (state.inView) start();
          else stop();
        },
        { threshold: 0 }
      );
      io.observe(canvas);
    }

    /*
     * ResizeObserver (didaftarkan di dalam effect yang sama, BUKAN hook lain)
     * memastikan canvas dibangun ulang begitu layout benar-benar punya ukuran.
     */
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (state.particles.length === 0) build();
        else onResize();
      });
      ro.observe(canvas);
      if (canvas.parentElement) ro.observe(canvas.parentElement);
    }

    // Bangun sekarang; build() akan retry sendiri jika layout belum siap.
    build();

    // Jaring pengaman: setelah font & layout selesai, paksa ukur ulang.
    const onLoad = () => build();
    window.addEventListener('load', onLoad);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => build()).catch(() => {});
    }

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      cancelAnimationFrame(retryId);
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('load', onLoad);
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

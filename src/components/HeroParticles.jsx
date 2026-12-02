import { useLayoutEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../shared';

const COLORS = ['rgba(88,166,255,', 'rgba(188,140,255,', 'rgba(63,185,80,'];
const LINE = 'rgba(139,148,158,';

export default function HeroParticles() {
  const canvasRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const canvasWidthRef = useRef(1);
  const canvasHeightRef = useRef(1);
  const particlesRef = useRef([]);
  const initRef = useRef(false);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // ====== LOG: status ukuran saat mount ======
    const rect = canvas.getBoundingClientRect();
    const par = canvas.parentElement?.getBoundingClientRect();
    console.log('[PARTICLE] MT1: { rw:', rect.width, ' rh:', rect.height,
      ', pw:', par ? par.width : 'no-parent', ', ph:', par ? par.height : 'no-parent',
      ', iw:', window.innerWidth, ', ih:', window.innerHeight,
      ', rs:', document.readyState, '}');

    // ====== HITUNG UKURAN: fallback urutan penting ======
    let width = rect.width;
    let height = rect.height;

    if (width < 1) width = canvas.offsetWidth;
    if (height < 1) height = canvas.offsetHeight;
    if (width < 1) width = canvas.clientWidth;
    if (height < 1) height = canvas.clientHeight;
    if (width < 1 && par) { width = par.width; height = par.height; }
    if (width < 1) width = window.innerWidth;
    if (height < 1) height = window.innerHeight;

    width = Math.max(1, width);
    height = Math.max(1, height);

    canvasWidthRef.current = width;
    canvasHeightRef.current = height;

    console.log('[PARTICLE] UKURAN SETTLE: W=', width, 'H=', height,
      '| offsetW:', canvas.offsetWidth, '| clientW:', canvas.clientWidth);

    // Jika dimensi masih 0 total, coba ResizeObserver
    if (width < 1 || height < 1) {
      console.log('[PARTICLE] Dimensi 0 setelah fallback, pakai ResizeObserver');
      const ro = new ResizeObserver(entries => {
        const entry = entries[0];
        if (entry.contentBoxSize) {
          canvasWidthRef.current = Math.max(1, entry.contentBoxSize.inlineBlock || entry.contentBoxSize[0].inlineBlock || 1);
          canvasHeightRef.current = Math.max(1, entry.contentBoxSize.block || entry.contentBoxSize[0].block || 1);
        } else {
          canvasWidthRef.current = Math.max(1, entry.target.offsetWidth);
          canvasHeightRef.current = Math.max(1, entry.target.offsetHeight);
        }
        console.log('[PARTICLE] ResizeObserver: W=', canvasWidthRef.current, 'H=', canvasHeightRef.current);
        ro.disconnect();
        initRef.current = true;
        runInitAndStart();
      });
      if (canvas.parentElement) ro.observe(canvas.parentElement);
      else ro.observe(canvas);
      return;
    }

    // ====== INISIALISASI PARTIKEL ======
    if (initRef.current) return;
    initRef.current = true;

    // Hitung jumlah partikel
    const count = width < 640
      ? Math.max(36, Math.round((width * 0.60) / 16))
      : Math.max(28, Math.min(160, Math.round(width / 16)));

    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: 0.8 + Math.random() * 1.8,
      color: COLORS[i % COLORS.length],
      life: Math.random(),
    }));

    console.log('[PARTICLE] init done, count=', count,
      '| first3:', particles.slice(0, 3).map(p => ({ x: p.x.toFixed(2), y: p.y.toFixed(2) })));

    // ====== LOOP ANIMASI ======
    let widthLocal = canvasWidthRef.current;
    let heightLocal = canvasHeightRef.current;
    let particlesLocal = particles;
    let frame = 0;
    let lastTime = 0;
    let inView = true;
    const pointer = { x: -9999, y: -9999, active: false };

    // ====== LOG: 5 frame pertama ======
    const tick = (timestamp) => {
      const dt = timestamp - lastTime;
      if (frame < 5) {
        console.log('[PARTICLE] frame', frame, { dt: dt.toFixed(3), ts: timestamp, lt: lastTime });
      }
      lastTime = timestamp;
      frame++;

      if (frame >= 5) {
        if (particlesLocal && particlesLocal.length > 0) {
          console.log('[PARTICLE] after loop start: first 3 particles:');
          for (let i = 0; i < Math.min(3, particlesLocal.length); i++) {
            const p = particlesLocal[i];
            console.log('[PARTICLE] particle', i, { x: (p.x||0).toFixed(2), y: (p.y||0).toFixed(2), vx: (p.vx||0).toFixed(2), vy: (p.vy||0).toFixed(2) });
          }
        }
        drawLoop();
        return;
      }
      draw();
      requestAnimationFrame(tick);
    };

    const draw = () => {
      if (widthLocal < 1 || heightLocal < 1) {
        console.log('[PARTICLE] SKIP draw: W<1 || H<1', { w: widthLocal, h: heightLocal });
        return;
      }
      ctx.clearRect(0, 0, widthLocal, heightLocal);

      const linkDist = widthLocal < 640 ? Math.max(24, Math.round(widthLocal * 0.10)) : Math.max(32, Math.round(widthLocal * 0.08));
      const cursorRadius = widthLocal < 640 ? 110 : 140;
      const cursorForce = 0.00012;

      if (particlesLocal && particlesLocal.length > 0) {
        const first3 = particlesLocal.slice(0, 3).map(p => ({
          x: p.x === undefined || p.x === null || isNaN(p.x) ? 'NaN' : Number(p.x).toFixed(2),
          y: p.y === undefined || p.y === null || isNaN(p.y) ? 'NaN' : Number(p.y).toFixed(2),
          vx: p.vx === undefined || p.vx === null || isNaN(p.vx) ? 'NaN' : Number(p.vx).toFixed(2),
          vy: p.vy === undefined || p.vy === null || isNaN(p.vy) ? 'NaN' : Number(p.vy).toFixed(2),
        }));
        console.log('[PARTICLE] frame draw first3:', first3);
      }

      for (let i = 0; i < particlesLocal.length; i++) {
        const p = particlesLocal[i];
        if (!p) continue;

        if (p.x === undefined || p.x === null || isNaN(p.x)) {
          console.log('[PARTICLE] particle', i, 'HAS NaN/undefined x! resetting to center');
          p.x = widthLocal / 2;
          p.y = heightLocal / 2;
        }
        if (p.y === undefined || p.y === null || isNaN(p.y)) {
          console.log('[PARTICLE] particle', i, 'HAS NaN/undefined y! resetting to center');
          p.x = widthLocal / 2;
          p.y = heightLocal / 2;
        }
        if ((p.vx === undefined || p.vx === null || isNaN(p.vx))) {
          console.log('[PARTICLE] particle', i, 'HAS NaN/undefined vx! resetting');
          p.vx = (Math.random() - 0.5) * 0.5;
        }
        if ((p.vy === undefined || p.vy === null || isNaN(p.vy))) {
          console.log('[PARTICLE] particle', i, 'HAS NaN/undefined vy! resetting');
          p.vy = (Math.random() - 0.5) * 0.5;
        }

        if (p.x < 0 || p.x > widthLocal) p.vx *= -1;
        if (p.y < 0 || p.y > heightLocal) p.vy *= -1;
        p.x = Math.max(1, Math.min(widthLocal, p.x));
        p.y = Math.max(1, Math.min(heightLocal, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}0.72)`;
        ctx.fill();
      }

      for (let i = 0; i < particlesLocal.length; i++) {
        const a = particlesLocal[i];
        for (let j = i + 1; j < particlesLocal.length; j++) {
          const b = particlesLocal[j];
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

      canvasWidthRef.current = widthLocal;
      canvasHeightRef.current = heightLocal;
      particlesRef.current = particlesLocal;
    };

    const drawLoop = () => {
      if (inView && !reduce) {
        draw();
        requestAnimationFrame(drawLoop);
      }
    };

    // Mulai loop
    const now = performance.now();
    tick(now);

    // Event listeners
    window.addEventListener('resize', () => {
      const rect = canvas.getBoundingClientRect();
      widthLocal = Math.max(1, rect.width);
      heightLocal = Math.max(1, rect.height);
      canvas.width = Math.round(widthLocal * dpr);
      canvas.height = Math.round(heightLocal * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    window.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width &&
        pointer.y >= 0 && pointer.y <= rect.height;
    });
    window.addEventListener('pointerleave', () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    });

    return () => {
      console.log('[PARTICLE] cleanup');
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
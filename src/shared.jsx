import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

/* ---------- Ikon SVG ---------- */
export const ICON_PATHS = {
  github:
    'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z',
  star:
    'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  fork:
    'M6 3a3 3 0 102.83 4H11v4a3 3 0 003 3h1.17a3 3 0 100-2H14a1 1 0 01-1-1V7h2.17A3 3 0 1018 3a3 3 0 00-2.83 2H8.83A3 3 0 006 3zm0 14a3 3 0 102.83 2H11a3 3 0 003-3v-1h-2v1a1 1 0 01-1 1H8.83A3 3 0 006 17z',
  email:
    'M3.5 5h17L12 10.7 3.5 5zM2 6.9v10.6A1.5 1.5 0 003.5 19h17a1.5 1.5 0 001.5-1.5V6.9l-10 6.6L2 6.9z',
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  link:
    'M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v8H3V5h2z',
};

export function Icon({ name, style, className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d={ICON_PATHS[name] || ICON_PATHS.link} fill="currentColor" />
    </svg>
  );
}

export const LANG_COLORS = {
  JavaScript: '#d29922',
  Python: '#58a6ff',
};

/* ---------- prefers-reduced-motion ---------- */
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion:reduce)').matches
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion:reduce)');
    const onChange = (e) => setReduce(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduce;
}

/* ---------- IntersectionObserver sederhana ---------- */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px', ...options }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

/* ---------- Animasi angka count-up ---------- */
export function useCountUp(target, suffix = '', duration = 900, start = false) {
  const [value, setValue] = useState(0);
  const reduce = usePrefersReducedMotion();
  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min((t - t0) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration, reduce]);
  return `${value}${suffix}`;
}

/* ---------- Efek tilt 3D untuk kartu foto / elemen interaktif ---------- */
export function useTilt(max = 7) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();

  const onPointerMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el || reduce) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(
        2
      )}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      el.style.setProperty('--tilt-glow', '1');
      el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    },
    [max, reduce]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--tilt-glow', '0');
  }, []);

  return { ref, onPointerMove, onPointerLeave, onBlur: onPointerLeave };
}

/* ---------- Sorotan mengikuti kursor pada kartu .spotlight ---------- */
export function useSpotlight() {
  useEffect(() => {
    let frame = 0;
    let pending = null;

    const apply = () => {
      frame = 0;
      if (!pending) return;
      const { el, x, y } = pending;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${x - rect.left}px`);
      el.style.setProperty('--spot-y', `${y - rect.top}px`);
      pending = null;
    };

    const onMove = (e) => {
      if (!(e.target instanceof Element)) return;
      const target = e.target.closest('.spotlight');
      if (!target) return;
      pending = { el: target, x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}

/* ---------- Tombol magnetis mengikuti kursor ---------- */
export function useMagnetic() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    let active = null;
    let frame = 0;

    const reset = (el) => {
      if (!el) return;
      el.style.transform = '';
    };

    const onMove = (e) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('[data-magnetic]');
      if (active && active !== el) {
        reset(active);
        active = null;
      }
      if (!el) return;
      active = el;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${Math.max(-6, Math.min(6, dx)).toFixed(
          1
        )}px, ${Math.max(-5, Math.min(5, dy)).toFixed(1)}px, 0)`;
      });
    };

    const onLeave = () => {
      reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      reset(active);
    };
  }, [reduce]);
}

/* ---------- Efek riak saat tombol ditekan ---------- */
export function useRipple() {
  useEffect(() => {
    const onDown = (e) => {
      if (!(e.target instanceof Element)) return;
      const host = e.target.closest('[data-ripple]');
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      host.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
}

/* ---------- Toast global ---------- */
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const timer = useRef(null);
  const toast = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 3000);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        id="toast"
        role="status"
        aria-live="polite"
        className={`fixed bottom-12 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-[#e6edf3] text-white dark:text-slate-900 font-mono text-xs shadow-xl overflow-hidden transition-all duration-300 ${
          message ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <svg
          className="w-4 h-4 text-gh-green shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span>{message || 'Berhasil!'}</span>
        {message && <span key={message} className="toast-progress" aria-hidden="true" />}
      </div>
    </ToastContext.Provider>
  );
}

/* ---------- Clipboard ---------- */
export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback di bawah */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/* ---------- Section aktif untuk navbar / status bar ---------- */
export function useActiveSection(ids) {
  const key = ids.join('|');
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const list = key.split('|');
    const onScroll = () => {
      const y = window.scrollY || 0;
      const atBottom =
        y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      let current = list[0];
      list.forEach((id) => {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop - 160) current = id;
      });
      if (atBottom) current = list[list.length - 1];
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [key]);
  return active;
}

/* ---------- Posisi sliding filter pill (dipertahankan untuk kompatibilitas) ---------- */
export function movePill(pillEl, btn) {
  if (!pillEl || !btn) return;
  pillEl.style.width = btn.offsetWidth + 'px';
  pillEl.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
}

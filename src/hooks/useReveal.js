import { useEffect, useRef } from 'react';

/* Satu observer bersama untuk seluruh elemen .reveal.
   threshold 0.15 + rootMargin negatif di bawah => elemen muncul sekali saja. */
let sharedObserver;

function getObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        sharedObserver.unobserve(el);

        /* Lepas will-change begitu transisi selesai. */
        const release = (e) => {
          if (e && e.propertyName !== 'transform') return;
          el.style.willChange = 'auto';
          el.removeEventListener('transitionend', release);
        };
        el.addEventListener('transitionend', release);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  return sharedObserver;
}

/**
 * Pasang scroll reveal pada sebuah elemen.
 * Mengembalikan ref yang harus ditempelkan ke DOM node.
 * Menambahkan pengecekan posisi viewport pada mount agar animasi tetap
 * tertrigger ketika elemen di-render ulang (misal: setelah filter kategori
 * diubah di Portfolio atau Certificates).
 */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      el.style.willChange = 'auto';
      return;
    }

    // Setup observer
    const io = getObserver();
    io.observe(el);

    // Cek apakah elemen sudah terlihat di viewport saat ini (bisa terjadi
    // saat halaman dimuat atau elemen di-render ulang setelah filter).
    // Jika sudah terlihat, langsung tambahkan class is-visible agar animasi
    // dimulai segera tanpa menunggu scroll selanjutnya.
    const rect = el.getBoundingClientRect();
    const isVisible =
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth);

    if (isVisible) {
      el.classList.add('is-visible');
      el.style.willChange = 'auto';
    }

    return () => {
      io.unobserve(el);
    };
  }, []);

  return ref;
}
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { DATA } from './data';
import { DATA_EN } from './data.en';

/* ============================================================================
   SISTEM BAHASA (i18n) — Indonesia (id) & English (en)
   - LanguageProvider menyimpan pilihan bahasa di localStorage.
   - useLang() memberi { lang, setLang, toggleLang, t }.
   - useData() memberi DATA yang sudah dilokalkan.
============================================================================ */

const STORAGE_KEY = 'lang';
const SUPPORTED = ['id', 'en'];

const UI = {
  id: {
    /* Navigasi */
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.projects': 'Proyek',
    'nav.certificates': 'Sertifikat',
    'nav.skills': 'Keahlian',
    'nav.resume': 'Resume',
    'nav.contact': 'Kontak',
    'nav.commandTitle': 'Buka Command Palette (Ctrl+K)',
    'nav.themeAria': 'Ganti Mode Gelap / Terang',
    'nav.themeLight': 'Aktifkan mode terang',
    'nav.themeDark': 'Aktifkan mode gelap',
    'nav.hire': 'Hire saya',
    'nav.menu': 'Buka Menu',
    'nav.langTitle': 'Ganti bahasa (ID/EN)',

    /* Hero */
    'hero.viewProjects': 'LIHAT PROYEK',
    'hero.downloadCv': 'UNDUH CV',
    'hero.terminalIntro': 'awic-shell v1.0 — ketik help atau klik perintah cepat di bawah.',
    'hero.openTerminal': 'Buka bash — terminal',
    'hero.terminalPlaceholder': 'ketik perintah (mis. test)...',
    'hero.profileAlt': 'Foto Profil',
    'hero.downloadToast': 'Mengunduh CV Ayub Wicaksono…',
    'hero.available': 'Tersedia untuk bekerja',

    /* Tentang */
    'about.eyebrow': '01. // TENTANG SAYA',

    /* Proyek */
    'portfolio.eyebrow': '02. // PROYEK GITHUB',
    'portfolio.title': 'Karya Terbaru',
    'portfolio.public': 'Public',
    'portfolio.detailAria': 'Detail proyek',
    'portfolio.emptyDesc': 'Repositori proyek open-source di GitHub.',
    'filter.all': 'Semua',
    'filter.other': 'Lainnya',

    /* Sertifikat */
    'cert.eyebrow': '03. // SERTIFIKAT',
    'cert.title': 'Sertifikasi & Pencapaian',
    'cert.viewAria': 'Lihat sertifikat',
    'cert.verified': '✓ Verified Credential',
    'cert.fallback': 'Sertifikat',
    'cert.cat.Penghargaan': 'Penghargaan',
    'cert.cat.AI Dev': 'AI Dev',

    /* Keahlian */
    'skills.eyebrow': '04. // KEAHLIAN',
    'skills.usedIn': 'Dipakai di: ',
    'skills.methods': 'METODE KERJA',

    /* Resume */
    'resume.eyebrow': '05. // RESUME',
    'resume.title': 'Pengalaman & Pendidikan',

    /* CTA */
    'cta.title': 'Mari bekerja sama!',
    'cta.text': 'Punya proyek atau ide yang ingin diwujudkan? Jangan ragu untuk menghubungi saya.',
    'cta.button': 'Hubungi Saya',

    /* Kontak */
    'contact.eyebrow': '06. // KONTAK',
    'contact.title': 'Hubungi Saya',
    'contact.lead': 'Terbuka untuk proyek lepas, kolaborasi produk digital, maupun peluang kerja penuh waktu.',
    'contact.copyEmail': 'Salin Email',
    'contact.name': 'Nama',
    'contact.namePlaceholder': 'Nama Anda',
    'contact.message': 'Pesan',
    'contact.messagePlaceholder': 'Tulis pesan atau kebutuhan proyek Anda...',
    'contact.errorBoth': 'Isi nama dan pesan terlebih dahulu.',
    'contact.errorName': 'Isi nama terlebih dahulu.',
    'contact.errorMessage': 'Isi pesan terlebih dahulu.',
    'contact.send': 'Kirim lewat email',
    'contact.mailSubject': 'Kolaborasi Proyek dari',
    'contact.mailGreeting': 'Halo Ayub,',
    'contact.mailName': 'Nama',
    'contact.toastOpening': 'Membuka aplikasi email...',
    'contact.copyOk': 'berhasil disalin!',
    'contact.copyPlain': 'Email',

    /* Modal */
    'modal.repo': 'Repositori GitHub',
    'modal.background': 'Latar belakang',
    'modal.process': 'Proses pengerjaan',
    'modal.role': 'Peran saya',
    'modal.result': 'Hasil akhir',
    'modal.openGithub': 'Buka di GitHub ↗',
    'modal.liveDemo': 'Live Demo ↗',
    'modal.prev': '← Sebelumnya',
    'modal.next': 'Berikutnya →',
    'modal.zoomHint': 'Klik untuk memperbesar atau memperkecil',
    'modal.zoomIn': 'Klik untuk Zoom In',
    'modal.zoomOut': 'Klik untuk Zoom Out',
    'modal.issuer': 'Penerbit',
    'modal.year': 'Tahun',
    'modal.project': 'Proyek',
    'modal.validUntil': 'Berlaku hingga',
    'modal.verify': 'Verifikasi Sertifikat ↗',
    'modal.viewProject': 'Lihat Proyek ↗',
    'modal.aria': 'Detail portofolio',
    'modal.close': 'Tutup',
    'modal.emptyDesc': 'Repositori proyek open-source di GitHub.',

    /* Command Palette */
    'cmd.terminal': '>_ Buka Terminal Interaktif',
    'cmd.theme': '☾ Ganti Mode Gelap / Terang',
    'cmd.copyEmail': '✉ Salin Email',
    'cmd.copied': 'disalin ke clipboard!',
    'cmd.placeholder': 'Cari bagian, ganti tema, atau salin email...',
    'cmd.notFound': 'Tidak ditemukan.',

    /* Toast */
    'toast.success': 'Berhasil!',
  },

  en: {
    /* Navigation */
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.certificates': 'Certificates',
    'nav.skills': 'Skills',
    'nav.resume': 'Resume',
    'nav.contact': 'Contact',
    'nav.commandTitle': 'Open Command Palette (Ctrl+K)',
    'nav.themeAria': 'Toggle Dark / Light Mode',
    'nav.themeLight': 'Enable light mode',
    'nav.themeDark': 'Enable dark mode',
    'nav.hire': 'Hire me',
    'nav.menu': 'Open Menu',
    'nav.langTitle': 'Switch language (ID/EN)',

    /* Hero */
    'hero.viewProjects': 'VIEW PROJECTS',
    'hero.downloadCv': 'DOWNLOAD CV',
    'hero.terminalIntro': 'awic-shell v1.0 — type help or click a quick command below.',
    'hero.openTerminal': 'Open bash — terminal',
    'hero.terminalPlaceholder': 'type a command (e.g. test)...',
    'hero.profileAlt': 'Profile Photo',
    'hero.downloadToast': 'Downloading Ayub Wicaksono’s CV…',
    'hero.available': 'Available for work',

    /* About */
    'about.eyebrow': '01. // ABOUT ME',

    /* Projects */
    'portfolio.eyebrow': '02. // GITHUB PROJECTS',
    'portfolio.title': 'Latest Work',
    'portfolio.public': 'Public',
    'portfolio.detailAria': 'Project detail',
    'portfolio.emptyDesc': 'Open-source project repository on GitHub.',
    'filter.all': 'All',
    'filter.other': 'Other',

    /* Certificates */
    'cert.eyebrow': '03. // CERTIFICATES',
    'cert.title': 'Certifications & Achievements',
    'cert.viewAria': 'View certificate',
    'cert.verified': '✓ Verified Credential',
    'cert.fallback': 'Certificate',
    'cert.cat.Penghargaan': 'Award',
    'cert.cat.AI Dev': 'AI Dev',

    /* Skills */
    'skills.eyebrow': '04. // SKILLS',
    'skills.usedIn': 'Used in: ',
    'skills.methods': 'WORK METHODS',

    /* Resume */
    'resume.eyebrow': '05. // RESUME',
    'resume.title': 'Experience & Education',

    /* CTA */
    'cta.title': 'Let’s work together!',
    'cta.text': 'Have a project or idea you’d like to bring to life? Feel free to reach out.',
    'cta.button': 'Contact Me',

    /* Contact */
    'contact.eyebrow': '06. // CONTACT',
    'contact.title': 'Contact Me',
    'contact.lead': 'Open to freelance projects, digital product collaborations, and full-time opportunities.',
    'contact.copyEmail': 'Copy Email',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Write your message or project needs...',
    'contact.errorBoth': 'Please fill in both name and message.',
    'contact.errorName': 'Please fill in your name.',
    'contact.errorMessage': 'Please fill in your message.',
    'contact.send': 'Send via email',
    'contact.mailSubject': 'Project Collaboration from',
    'contact.mailGreeting': 'Hello Ayub,',
    'contact.mailName': 'Name',
    'contact.toastOpening': 'Opening email app...',
    'contact.copyOk': 'copied successfully!',
    'contact.copyPlain': 'Email',

    /* Modal */
    'modal.repo': 'GitHub Repository',
    'modal.background': 'Background',
    'modal.process': 'Process',
    'modal.role': 'My role',
    'modal.result': 'Result',
    'modal.openGithub': 'Open on GitHub ↗',
    'modal.liveDemo': 'Live Demo ↗',
    'modal.prev': '← Previous',
    'modal.next': 'Next →',
    'modal.zoomHint': 'Click to zoom in or out',
    'modal.zoomIn': 'Click to Zoom In',
    'modal.zoomOut': 'Click to Zoom Out',
    'modal.issuer': 'Issuer',
    'modal.year': 'Year',
    'modal.project': 'Project',
    'modal.validUntil': 'Valid until',
    'modal.verify': 'Verify Certificate ↗',
    'modal.viewProject': 'View Project ↗',
    'modal.aria': 'Portfolio detail',
    'modal.close': 'Close',
    'modal.emptyDesc': 'Open-source project repository on GitHub.',

    /* Command Palette */
    'cmd.terminal': '>_ Open Interactive Terminal',
    'cmd.theme': '☾ Toggle Dark / Light Mode',
    'cmd.copyEmail': '✉ Copy Email',
    'cmd.copied': 'copied to clipboard!',
    'cmd.placeholder': 'Search sections, toggle theme, or copy email...',
    'cmd.notFound': 'Not found.',

    /* Toast */
    'toast.success': 'Success!',
  },
};

const LanguageContext = createContext(null);

/* Durasi animasi ganti bahasa (ms). */
const OUT_MS = 150;
const IN_MS = 360;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'id';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch {
      /* localStorage bisa diblokir */
    }
    return 'id';
  });

  const langRef = useRef(lang);
  const animatingRef = useRef(false);
  const queuedRef = useRef(null);
  const runTransitionRef = useRef(null);

  /* Commit bahasa baru; flushSync supaya teks baru langsung tergambar
     saat animasi masuk dimulai. */
  const commit = useCallback((next) => {
    langRef.current = next;
    flushSync(() => setLangState(next));
  }, []);

  const runTransition = useCallback(
    (target) => {
      const el =
        typeof document !== 'undefined'
          ? document.querySelector('[data-lang-scope]')
          : null;

      const finish = () => {
        animatingRef.current = false;
        const queued = queuedRef.current;
        queuedRef.current = null;
        if (queued && queued !== langRef.current) {
          runTransitionRef.current?.(queued);
        }
      };

      if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) {
        commit(target);
        finish();
        return;
      }

      animatingRef.current = true;

      const out = el.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0.08, transform: 'translateY(-8px)' },
        ],
        {
          duration: OUT_MS,
          easing: 'cubic-bezier(0.4, 0, 1, 1)',
          fill: 'forwards',
        }
      );

      out.finished
        .then(() => {
          commit(target);

          const enter = el.animate(
            [
              { opacity: 0.08, transform: 'translateY(12px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: IN_MS,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
          );

          return enter.finished.then(() => {
            out.cancel();
          });
        })
        .then(finish)
        .catch(() => {
          /* Animasi dibatalkan (mis. elemen dilepas) */
          out.cancel();
          finish();
        });
    },
    [commit]
  );

  useEffect(() => {
    runTransitionRef.current = runTransition;
  }, [runTransition]);

  const setLang = useCallback(
    (next) => {
      const target = SUPPORTED.includes(next) ? next : 'id';
      if (target === langRef.current) return;

      if (animatingRef.current) {
        queuedRef.current = target;
        return;
      }

      runTransition(target);
    },
    [runTransition]
  );

  const toggleLang = useCallback(() => {
    const base = queuedRef.current ?? langRef.current;
    setLang(base === 'id' ? 'en' : 'id');
  }, [setLang]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* localStorage bisa diblokir */
    }
  }, [lang]);

  const t = useCallback(
    (key) => UI[lang]?.[key] ?? UI.id?.[key] ?? key,
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLang harus dipakai di dalam <LanguageProvider>.');
  }
  return ctx;
}

/* Data yang sudah dilokalkan. */
export function useData() {
  const { lang } = useLang();
  return lang === 'en' ? DATA_EN : DATA;
}

/* Label kategori sertifikat yang sudah dilokalkan (nilai tetap stabil). */
export function useCategoryLabel() {
  const { lang } = useLang();
  return useCallback(
    (category) => {
      if (!category) return '';
      const key = `cert.cat.${category}`;
      return UI[lang]?.[key] ?? category;
    },
    [lang]
  );
}

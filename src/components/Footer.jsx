import { useEffect, useState } from 'react';

const IDS = ['beranda', 'tentang', 'proyek', 'sertifikat', 'keahlian', 'resume', 'kontak'];

export default function Footer() {
  const [status, setStatus] = useState({ line: 1, pct: 0, section: 'beranda' });

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0;
      const line = Math.max(1, Math.round(scrollTop / 24) + 1);

      let current = IDS[0];
      IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 160) current = id;
      });
      if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = IDS[IDS.length - 1];
      }

      setStatus({ line, pct, section: current });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-gh-blue dark:bg-gh-surface border-t border-blue-600 dark:border-gh-border text-white dark:text-[#8b949e] font-mono text-[11px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="font-medium text-white dark:text-gh-green">⎇ main*</span>
          <span className="hidden sm:inline">⊗ 0 errors, ⚠ 0 warnings</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-white/90 dark:text-[#c9d1d9]">
            #{status.section}
          </span>
          <span>
            Ln {status.line}, Col 1 • {status.pct}%
          </span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden md:inline text-white dark:text-gh-blue">TypeScript / HTML</span>
        </div>
      </div>
    </footer>
  );
}

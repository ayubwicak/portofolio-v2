import { useEffect, useState } from 'react';
import { useActiveSection } from '../shared';
import { useData, useLang } from '../i18n';
import CommandPalette from './CommandPalette';

const NAV_ITEMS = [
  ['beranda', 'nav.home'],
  ['tentang', 'nav.about'],
  ['proyek', 'nav.projects'],
  ['sertifikat', 'nav.certificates'],
  ['keahlian', 'nav.skills'],
  ['resume', 'nav.resume'],
  ['kontak', 'nav.contact'],
];
const IDS = NAV_ITEMS.map(([id]) => id);

export default function Nav({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const active = useActiveSection(IDS);
  const { lang, toggleLang, t } = useLang();
  const DATA = useData();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!cmdOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [cmdOpen]);

  const navClass = (id) =>
    `nav-link px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-[#e6edf3] hover:bg-slate-100 dark:hover:bg-gh-surface transition-colors ${
      active === id ? 'active' : ''
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-gh-bg/85 border-b border-slate-200 dark:border-gh-border transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#beranda"
            className="font-mono text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-[#e6edf3] hover:text-gh-blue dark:hover:text-gh-blue transition-colors flex items-center gap-2"
          >
            <img
              src={DATA.photo}
              alt="Ayub"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  'https://placehold.co/56x56/161b22/58a6ff?text=AW';
              }}
              className="w-7 h-7 rounded-full object-cover border border-slate-300 dark:border-gh-border bg-gh-surface"
            />
            <span>
              <span className="text-gh-green">~/</span>ayub
            </span>
          </a>

          <nav
            key={lang}
            className="lang-fade-in hidden lg:flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-[#8b949e]"
          >
            {NAV_ITEMS.map(([id, key]) => (
              <a key={id} href={`#${id}`} data-section={id} className={navClass(id)}>
                {t(key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              id="cmd-trigger"
              type="button"
              title={t('nav.commandTitle')}
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-mono text-xs text-slate-600 dark:text-[#8b949e] bg-slate-100 dark:bg-gh-surface border border-slate-200 dark:border-gh-border hover:border-gh-blue dark:hover:border-gh-blue transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-gh-bg border border-slate-200 dark:border-gh-border">
                Ctrl+K
              </kbd>
            </button>

            <button
              id="lang-toggle"
              type="button"
              role="switch"
              aria-checked={lang === 'en'}
              aria-label={t('nav.langTitle')}
              title={t('nav.langTitle')}
              onClick={toggleLang}
              className="relative grid h-7 w-[64px] grid-cols-2 items-center rounded-full border border-slate-200 dark:border-gh-border bg-slate-100 dark:bg-gh-bg p-0.5 font-mono text-[10px] font-semibold transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-white dark:bg-gh-surface shadow-sm ring-1 ring-slate-200 dark:ring-gh-border will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  lang === 'en' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <span
                className={`relative z-10 text-center transition-all duration-300 ${
                  lang === 'id'
                    ? 'text-gh-blue scale-105'
                    : 'text-slate-500 dark:text-[#8b949e] scale-100'
                }`}
              >
                ID
              </span>
              <span
                className={`relative z-10 text-center transition-all duration-300 ${
                  lang === 'en'
                    ? 'text-gh-blue scale-105'
                    : 'text-slate-500 dark:text-[#8b949e] scale-100'
                }`}
              >
                EN
              </span>
            </button>

            <button
              id="theme-toggle"
              type="button"
              aria-label={t('nav.themeAria')}
              title={dark ? t('nav.themeLight') : t('nav.themeDark')}
              onClick={onToggleTheme}
              className="p-2 rounded-lg text-slate-600 dark:text-[#8b949e] bg-slate-100 dark:bg-gh-surface border border-slate-200 dark:border-gh-border hover:text-gh-blue dark:hover:text-gh-blue hover:rotate-12 transition-all"
            >
              <svg className="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
              <svg className="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            </button>

            <a
              href="#kontak"
              data-magnetic
              data-ripple
              className="btn-sheen hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg font-mono text-xs font-medium text-white bg-gh-blue hover:bg-blue-500 transition-colors"
            >
              <span key={lang} className="lang-fade-in">
                {t('nav.hire')}
              </span>
            </a>

            <button
              id="mobile-menu-btn"
              type="button"
              aria-label={t('nav.menu')}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-[#8b949e] bg-slate-100 dark:bg-gh-surface border border-slate-200 dark:border-gh-border"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          key={lang}
          className={`lang-fade-in ${
            open ? 'block' : 'hidden'
          } lg:hidden border-t border-slate-200 dark:border-gh-border bg-white dark:bg-gh-bg px-4 py-4 space-y-1 font-mono text-xs`}
        >
          {NAV_ITEMS.map(([id, key]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-gh-surface"
            >
              {t(key)}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 rounded-lg font-medium text-white bg-gh-blue"
            >
              {t('nav.hire')}
            </a>
          </div>
        </div>
      </header>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={onToggleTheme}
      />
    </>
  );
}

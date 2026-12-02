import { useEffect, useMemo, useRef, useState } from 'react';
import { copyText, useToast } from '../shared';
import { useData, useLang } from '../i18n';

export default function CommandPalette({ open, onClose, onToggleTheme }) {
  const { t } = useLang();
  const DATA = useData();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const sections = [
    ['beranda', `00. ${t('nav.home')}`],
    ['tentang', `01. ${t('nav.about')}`],
    ['proyek', `02. ${t('nav.projects')}`],
    ['sertifikat', `03. ${t('nav.certificates')}`],
    ['keahlian', `04. ${t('nav.skills')}`],
    ['resume', `05. ${t('nav.resume')}`],
    ['kontak', `06. ${t('nav.contact')}`],
  ];

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, [open]);

  const items = useMemo(
    () => [
      ...sections.map(([id, label]) => ({
        label,
        action: () => {
          window.location.hash = `#${id}`;
        },
      })),
      {
        label: t('cmd.terminal'),
        action: () => {
          window.location.hash = '#beranda';
          window.dispatchEvent(new Event('awic:open-terminal'));
        },
      },
      {
        label: t('cmd.theme'),
        action: () => onToggleTheme(),
      },
      {
        label: `${t('cmd.copyEmail')} (${DATA.email})`,
        action: async () => {
          const ok = await copyText(DATA.email);
          toast(
            ok
              ? `${t('contact.copyPlain')} ${DATA.email} ${t('cmd.copied')}`
              : `${t('contact.copyPlain')}: ${DATA.email}`
          );
        },
      },
    ],
    [onToggleTheme, toast, t, DATA.email]
  );

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const run = (item) => {
    item.action();
    onClose();
  };

  return (
    <div
      id="cmd-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm transition-opacity duration-200 ${
        open ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`w-full max-w-lg rounded-2xl bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border shadow-2xl overflow-hidden transition-all duration-200 ${
          open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-gh-border">
          <svg
            className="w-4 h-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filtered.length > 0) {
                e.preventDefault();
                run(filtered[0]);
              }
            }}
            placeholder={t('cmd.placeholder')}
            className="w-full bg-transparent text-sm focus:outline-none font-mono"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border">
            ESC
          </kbd>
        </div>
        <div className="p-2 max-h-72 overflow-y-auto font-mono text-xs space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => run(item)}
                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-gh-bg hover:text-gh-blue transition-all hover:translate-x-0.5 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-[10px] text-slate-400">↵</span>
              </button>
            ))
          ) : (
            <div className="px-3 py-4 text-center text-slate-400">{t('cmd.notFound')}</div>
          )}
        </div>
      </div>
    </div>
  );
}

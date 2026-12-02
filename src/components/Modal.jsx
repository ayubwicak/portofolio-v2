import { useEffect, useState } from 'react';
import { Icon, LANG_COLORS } from '../shared';
import { useCategoryLabel, useData, useLang } from '../i18n';
import CertThumb from './CertThumb';

const PILL =
  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border font-mono text-[11px] text-slate-600 dark:text-[#8b949e]';

export default function Modal({ modal, onClose, onNavigate }) {
  const { t } = useLang();
  const DATA = useData();
  const catLabel = useCategoryLabel();
  const projects = Array.isArray(DATA.projects) ? DATA.projects : [];
  const certificates = Array.isArray(DATA.certificates) ? DATA.certificates : [];
  const [zoomed, setZoomed] = useState(false);
  const open = Boolean(modal);

  useEffect(() => setZoomed(false), [modal?.mode, modal?.index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (modal.mode === 'gh-detail') {
        if (e.key === 'ArrowLeft') onNavigate(modal.index - 1, 'prev');
        if (e.key === 'ArrowRight') onNavigate(modal.index + 1, 'next');
      } else if (modal.mode === 'cert-detail' && certificates.length > 1) {
        if (e.key === 'ArrowLeft') onNavigate(modal.index - 1, 'prev');
        if (e.key === 'ArrowRight') onNavigate(modal.index + 1, 'next');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, modal, onClose, onNavigate]);

  useEffect(() => {
    if (open) document.getElementById('mx')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  let content = null;

  if (open && modal.mode === 'gh-detail' && projects.length) {
    const total = projects.length;
    const idx = ((modal.index % total) + total) % total;
    const p = projects[idx];
    const lang = p.lang || 'Lainnya';
    const color = LANG_COLORS[lang] || '#58a6ff';
    const repoHref = p.github || p.repoUrl || '#';
    const demoHref = p.live || p.demoUrl || '';
    const caseItems = [
      [t('modal.background'), p.problem],
      [t('modal.process'), p.process],
      [t('modal.role'), p.role],
      [t('modal.result'), p.result],
    ].filter((item) => item[1]);

    content = (
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-gh-blue/10 border border-gh-blue/30 text-gh-blue flex items-center justify-center">
            <Icon name="github" className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="font-mono text-[11px] text-gh-blue">{t('modal.repo')}</span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#e6edf3] break-words">
              {p.name}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={PILL}>
            <i
              className="w-2 h-2 rounded-full inline-block"
              style={{ background: color }}
            />
            {lang}
          </span>
          <span className={PILL}>
            <Icon name="star" className="w-3 h-3" /> {Number(p.stars || 0)} Stars
          </span>
          <span className={PILL}>
            <Icon name="fork" className="w-3 h-3" /> {Number(p.forks || 0)} Forks
          </span>
        </div>

        <p className="text-sm text-slate-600 dark:text-[#c9d1d9] leading-relaxed">
          {p.desc || t('modal.emptyDesc')}
        </p>

        {caseItems.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {caseItems.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 dark:border-gh-border bg-slate-50 dark:bg-gh-bg p-3"
              >
                <b className="block font-mono text-[11px] text-gh-blue mb-1">{label}</b>
                <p className="text-xs text-slate-600 dark:text-[#8b949e] leading-relaxed">
                  {value}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-5">
          <a
            href={repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-medium text-white bg-gh-blue hover:bg-blue-500 transition-colors"
          >
            {t('modal.openGithub')}
          </a>
          {demoHref && (
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-medium text-slate-700 dark:text-[#e6edf3] bg-white dark:bg-gh-bg border border-slate-300 dark:border-gh-border hover:border-gh-blue transition-colors"
            >
              {t('modal.liveDemo')}
            </a>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-gh-border font-mono text-xs">
          <button
            type="button"
            onClick={() => onNavigate(idx - 1, 'prev')}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors"
          >
            {t('modal.prev')}
          </button>
          <span className="text-slate-500 dark:text-[#8b949e]">
            {idx + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(idx + 1, 'next')}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors"
          >
            {t('modal.next')}
          </button>
        </div>
      </div>
    );
  }

  if (open && modal.mode === 'cert-detail' && certificates.length) {
    const total = certificates.length;
    const idx = ((modal.index % total) + total) % total;
    const c = certificates[idx];

    content = (
      <>
        <div
          className={`relative rounded-xl border border-slate-200 dark:border-gh-border bg-slate-100 dark:bg-gh-bg overflow-auto cursor-zoom-in ${
            zoomed ? 'max-h-[75vh]' : 'max-h-[55vh]'
          }`}
          title={t('modal.zoomHint')}
          onClick={() => setZoomed((z) => !z)}
        >
          <CertThumb cert={c} index={idx} showImage />
          <span className="sticky bottom-2 left-1/2 -translate-x-1/2 inline-block px-2.5 py-1 rounded-full bg-slate-900/80 text-white font-mono text-[10px]">
            {zoomed ? t('modal.zoomOut') : t('modal.zoomIn')}
          </span>
        </div>

        <div className="mt-5">
          <span className="font-mono text-[11px] text-gh-blue">
            {c.category ? catLabel(c.category) : t('cert.fallback')}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#e6edf3] mt-1">
            {c.title}
          </h3>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className={PILL}>
              {c.issuerLabel || t('modal.issuer')}: {c.issuerShort || c.issuer}
            </span>
            {c.date && <span className={PILL}>{t('modal.year')}: {c.date}</span>}
            {c.project && (
              <span className={PILL}>{t('modal.project')}: {c.projectShort || c.project}</span>
            )}
            {c.validUntil && (
              <span className={PILL}>{t('modal.validUntil')}: {c.validUntil}</span>
            )}
            {c.credentialId && <span className={PILL}>ID: {c.credentialId}</span>}
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            {(c.credentialUrl || c.link) && (
              <a
                href={c.credentialUrl || c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-medium text-white bg-gh-blue hover:bg-blue-500 transition-colors"
              >
                {t('modal.verify')}
              </a>
            )}
            {c.projectUrl && (
              <a
                href={c.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-medium text-slate-700 dark:text-[#e6edf3] bg-white dark:bg-gh-bg border border-slate-300 dark:border-gh-border hover:border-gh-blue transition-colors"
              >
                {t('modal.viewProject')}
              </a>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-gh-border font-mono text-xs">
            <button
              type="button"
              disabled={total <= 1}
              onClick={() => onNavigate(idx - 1, 'prev')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors disabled:opacity-40"
            >
              {t('modal.prev')}
            </button>
            <span className="text-slate-500 dark:text-[#8b949e]">
              {idx + 1} / {total}
            </span>
            <button
              type="button"
              disabled={total <= 1}
              onClick={() => onNavigate(idx + 1, 'next')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors disabled:opacity-40"
            >
              {t('modal.next')}
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      id="modal"
      role="dialog"
      aria-modal="true"
      aria-label={t('modal.aria')}
      className={`fixed inset-0 z-[60] items-center justify-center p-4 bg-black/70 backdrop-blur-sm ${
        open ? 'flex' : 'hidden'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        key={open ? 'open' : 'closed'}
        className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border shadow-2xl p-6 sm:p-7"
      >
        <button
          id="mx"
          type="button"
          aria-label={t('modal.close')}
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 dark:text-[#8b949e] bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border hover:text-gh-blue hover:border-gh-blue transition-colors"
        >
          ✕
        </button>
        <div className="pr-10">{content}</div>
      </div>
    </div>
  );
}

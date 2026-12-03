import { useState } from 'react';
import { useCategoryLabel, useData, useLang } from '../i18n';
import Reveal from './Reveal';

const ALL = 'all';

const CATEGORY_STYLES = {
  Penghargaan: {
    badge: 'bg-gh-yellow/15 text-amber-700 dark:text-gh-yellow border-gh-yellow/30',
    hover: 'hover:border-gh-yellow dark:hover:border-gh-yellow',
  },
  'AI Dev': {
    badge: 'bg-gh-purple/15 text-purple-700 dark:text-gh-purple border-gh-purple/30',
    hover: 'hover:border-gh-purple dark:hover:border-gh-purple',
  },
};

const DEFAULT_STYLE = {
  badge: 'bg-gh-blue/15 text-blue-700 dark:text-gh-blue border-gh-blue/30',
  hover: 'hover:border-gh-blue dark:hover:border-gh-blue',
};

export default function Certificates({ onOpen }) {
  const { t } = useLang();
  const DATA = useData();
  const catLabel = useCategoryLabel();
  const certificates = Array.isArray(DATA.certificates) ? DATA.certificates : [];
  const categoryValues = [ALL, ...new Set(certificates.map((c) => c.category || 'Other'))];
  const [active, setActive] = useState(ALL);
  const filtered =
    active === ALL
      ? certificates
      : certificates.filter((c) => (c.category || 'Other') === active);
  const categoryText = (value) => (value === ALL ? t('filter.all') : catLabel(value));

  return (
    <section id="sertifikat" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-gh-blue">{t('cert.eyebrow')}</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
            {t('cert.title')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {categoryValues.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={
                active === category
                  ? 'px-3.5 py-1.5 rounded-lg bg-gh-blue text-white font-medium transition-all hover:bg-blue-500 active:scale-95'
                  : 'px-3.5 py-1.5 rounded-lg bg-white dark:bg-gh-surface text-slate-600 dark:text-[#8b949e] border border-slate-200 dark:border-gh-border hover:border-gh-blue hover:-translate-y-0.5 active:scale-95 transition-all'
              }
            >
              {categoryText(category)}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((cert, i) => {
          const category = cert.category || 'Other';
          const style = CATEGORY_STYLES[category] || DEFAULT_STYLE;
          const index = certificates.indexOf(cert);
          return (
            <Reveal
              as="article"
              key={cert.title}
              className={`spotlight group cursor-pointer bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border hover:-translate-y-0.5 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 ${style.hover}`}
              delay={i * 80}
              tabIndex={0}
              role="button"
              aria-label={`${t('cert.viewAria')} ${cert.title}`}
              onClick={() => onOpen(index, 'next')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpen(index, 'next');
                }
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${style.badge}`}
                  >
                    {category === 'Other' ? t('filter.other') : catLabel(category)}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-[#8b949e]">
                    {cert.date || ''}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-[#e6edf3]">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#8b949e]">{cert.issuer}</p>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-gh-border cert-footer flex items-center justify-between font-mono text-xs text-gh-green">
                <span>{t('cert.verified')}</span>
                <span className="text-slate-500 dark:text-[#8b949e]">
                  {cert.issuerShort || cert.issuer}
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

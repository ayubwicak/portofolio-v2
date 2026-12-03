import { useState } from 'react';
import { LANG_COLORS } from '../shared';
import { useData, useLang } from '../i18n';
import Reveal from './Reveal';

const ALL = 'all';

export default function Portfolio({ onOpen }) {
  const { t } = useLang();
  const DATA = useData();
  const projects = Array.isArray(DATA.projects) ? DATA.projects : [];
  const categoryValues = [ALL, ...new Set(projects.map((p) => p.lang || 'Other'))];
  const [active, setActive] = useState(ALL);
  const filtered =
    active === ALL ? projects : projects.filter((p) => (p.lang || 'Other') === active);
  const categoryLabel = (value) =>
    value === ALL ? t('filter.all') : value === 'Other' ? t('filter.other') : value;

  return (
    <section id="proyek" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-gh-blue">{t('portfolio.eyebrow')}</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
            {t('portfolio.title')}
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
              {categoryLabel(category)}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project, i) => {
          const lang = project.lang || 'Other';
          const index = projects.indexOf(project);
          return (
            <Reveal
              as="article"
              key={project.name}
              className="spotlight group cursor-pointer bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border hover:border-gh-blue dark:hover:border-gh-blue hover:-translate-y-0.5 rounded-2xl p-5 flex flex-col justify-between gap-5 transition-all duration-200"
              delay={(i % 3) * 45}
              tabIndex={0}
              role="button"
              aria-label={`${t('portfolio.detailAria')} ${project.name}`}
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
                  <div className="flex items-center gap-2 text-slate-400 dark:text-[#8b949e]">
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-slate-200 dark:border-gh-border">
                      {t('portfolio.public')}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-[#8b949e]">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: LANG_COLORS[lang] || '#58a6ff' }}
                    />
                    {lang}
                  </span>
                </div>

                <h3 className="font-mono font-semibold text-sm text-gh-blue group-hover:underline break-words">
                  {project.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8b949e] leading-relaxed">
                  {project.desc || t('portfolio.emptyDesc')}
                </p>
              </div>

              <div className="pt-3.5 border-t border-slate-200 dark:border-gh-border flex items-center justify-between font-mono text-xs text-slate-500 dark:text-[#8b949e]">
                <div className="flex items-center gap-3">
                  <span>★ {Number(project.stars || 0)}</span>
                  <span>⑂ {Number(project.forks || 0)}</span>
                </div>
                <a
                  href={project.github || project.repoUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-slate-700 dark:text-[#c9d1d9] hover:text-gh-blue dark:hover:text-gh-blue transition-colors"
                >
                  <span>GitHub</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

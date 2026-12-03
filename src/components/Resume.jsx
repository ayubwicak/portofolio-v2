import { useData, useLang } from '../i18n';
import Reveal from './Reveal';

const EXPERIENCE_COMMITS = ['c8f2a10', '9a4e1b2'];
const EDUCATION_COMMITS = ['e41d90f', '7b0c3d1', '3f8a5e9'];

const EXPERIENCE_DOTS = ['bg-gh-green', 'bg-gh-blue'];
const EXPERIENCE_DATES = ['text-emerald-700 dark:text-gh-green', 'text-slate-500 dark:text-[#8b949e]'];

const EDUCATION_DOTS = ['bg-gh-blue', 'bg-gh-yellow', 'bg-gh-purple'];
const EDUCATION_DATES = [
  'text-gh-blue',
  'text-slate-500 dark:text-[#8b949e]',
  'text-purple-700 dark:text-gh-purple',
];

function Timeline({ items, commits, dots, dates, branch, accent }) {
  return (
    <div>
      <Reveal className="font-mono text-xs text-slate-500 dark:text-[#8b949e] mb-6 flex items-center gap-2">
        <span className={accent}>$</span> git log --branch={branch}
      </Reveal>

      <Reveal className="timeline-line pl-6 text-slate-200 dark:text-gh-border space-y-6">
        {items.map((item, i) => (
          <Reveal
            as="article"
            key={i}
            className="relative bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-5 text-slate-800 dark:text-[#e6edf3]"
            delay={80 + i * 100}
          >
            <span
              className={`absolute -left-[29px] top-6 w-3 h-3 rounded-full ring-4 ring-slate-50 dark:ring-gh-bg ${
                dots[i % dots.length]
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[11px]">
              <span className={dates[i % dates.length]}>{item.when}</span>
              <span className="text-slate-400 dark:text-[#8b949e]">
                commit {commits[i % commits.length]}
              </span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-[#e6edf3] text-base">
              {item.what}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#8b949e] leading-relaxed">
              {[item.where, item.desc].filter(Boolean).join('. ')}
            </p>
          </Reveal>
        ))}
      </Reveal>
    </div>
  );
}

export default function Resume() {
  const { t } = useLang();
  const DATA = useData();
  return (
    <section id="resume" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <Reveal className="mb-10 space-y-1.5">
        <p className="font-mono text-xs text-gh-blue">{t('resume.eyebrow')}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
          {t('resume.title')}
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Timeline
          items={DATA.experience || []}
          commits={EXPERIENCE_COMMITS}
          dots={EXPERIENCE_DOTS}
          dates={EXPERIENCE_DATES}
          branch="experience"
          accent="text-gh-green"
        />
        <Timeline
          items={DATA.education || []}
          commits={EDUCATION_COMMITS}
          dots={EDUCATION_DOTS}
          dates={EDUCATION_DATES}
          branch="education"
          accent="text-gh-blue"
        />
      </div>
    </section>
  );
}

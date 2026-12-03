import { useData, useLang } from '../i18n';
import Reveal from './Reveal';

const GROUP_STYLES = [
  {
    title: 'text-gh-blue',
    hover: 'hover:border-gh-blue/50',
    chip: 'hover:border-gh-blue hover:text-gh-blue',
  },
  {
    title: 'text-gh-green',
    hover: 'hover:border-gh-green/50',
    chip: 'hover:border-gh-green hover:text-gh-green',
  },
  {
    title: 'text-gh-yellow',
    hover: 'hover:border-gh-yellow/50',
    chip: 'hover:border-gh-yellow hover:text-gh-yellow',
  },
  {
    title: 'text-gh-green',
    hover: 'hover:border-gh-green/50',
    chip: 'hover:border-gh-green hover:text-gh-green',
  },
  {
    title: 'text-gh-purple',
    hover: 'hover:border-gh-purple/50',
    chip: 'hover:border-gh-purple hover:text-gh-purple',
  },
  {
    title: 'text-gh-blue',
    hover: 'hover:border-gh-blue/50',
    chip: 'hover:border-gh-blue hover:text-gh-blue',
  },
];

export default function Skills({ onOpen }) {
  const { t } = useLang();
  const DATA = useData();
  const projects = Array.isArray(DATA.projects) ? DATA.projects : [];
  const groups = Array.isArray(DATA.skillGroups) ? DATA.skillGroups : [];

  const openUsed = (entry) => {
    const index = projects.findIndex((p) => p.name === entry.repo);
    if (index < 0) return;
    document.getElementById('proyek')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onOpen(index, 'next');
  };

  return (
    <section id="keahlian" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <Reveal className="mb-10 space-y-2 max-w-2xl">
        <p className="font-mono text-xs text-gh-blue">{t('skills.eyebrow')}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
          {DATA.skillsTitle}
        </h2>
        <p className="text-sm text-slate-600 dark:text-[#8b949e] leading-relaxed">
          {DATA.skillsText}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((group, i) => {
          const style = GROUP_STYLES[i % GROUP_STYLES.length];
          return (
            <Reveal
              as="article"
              key={group.title}
              className={`spotlight bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all ${style.hover}`}
              delay={(i % 3) * 60}
            >
              <div className="space-y-3.5">
                <h3 className={`font-mono text-sm font-semibold ${style.title}`}>{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {(group.chips || []).map((chip, j) => (
                    <span
                      key={j}
                      className={`px-2.5 py-1 rounded-md font-mono text-xs bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border transition-all hover:-translate-y-0.5 active:scale-95 ${style.chip}`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <p className="pt-3 border-t border-slate-200 dark:border-gh-border font-mono text-[11px] text-slate-500 dark:text-[#8b949e]">
                <span>{t('skills.usedIn')}</span>
                {(group.usedIn || []).map((entry, j) => {
                  const linked = projects.some((p) => p.name === entry.repo);
                  return (
                    <span key={j}>
                      {j > 0 && ', '}
                      {linked ? (
                        <button
                          type="button"
                          onClick={() => openUsed(entry)}
                          className="hover:text-gh-blue hover:underline"
                        >
                          {entry.name}
                        </button>
                      ) : (
                        entry.name
                      )}
                    </span>
                  );
                })}
              </p>
            </Reveal>
          );
        })}
      </div>

      <Reveal
        className="spotlight mt-5 bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs"
        delay={120}
      >
        <span className="text-slate-500 dark:text-[#8b949e]">{t('skills.methods')}</span>
        <div className="flex flex-wrap items-center gap-3 text-slate-800 dark:text-[#e6edf3]">
          {(DATA.methods || []).map((method, i) => (
            <span key={method} className="flex items-center gap-3">
              {i > 0 && <span className="text-slate-400 dark:text-gh-border">•</span>}
              <span>{method}</span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

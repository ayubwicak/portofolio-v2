import { useCountUp, useInView } from '../shared';
import { useData, useLang } from '../i18n';
import Reveal from './Reveal';

const STAT_STYLES = [
  { text: 'text-gh-blue', hover: 'hover:border-gh-blue/60' },
  { text: 'text-gh-green', hover: 'hover:border-gh-green/60' },
  { text: 'text-gh-purple', hover: 'hover:border-gh-purple/60' },
];

const FACT_STYLES = [
  { text: 'text-gh-green', hover: 'hover:border-gh-green/50' },
  { text: 'text-gh-blue', hover: 'hover:border-gh-blue/50' },
  { text: 'text-gh-purple', hover: 'hover:border-gh-purple/50' },
];

function Stat({ item, start, style }) {
  const display = useCountUp(Number(item.value || 0), item.suffix || '', 900, start);
  return (
    <div
      className={`spotlight bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl px-3 py-3 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1 transition-colors ${style.hover}`}
    >
      <div className={`stat-counter font-mono text-xl sm:text-2xl font-bold ${style.text}`}>{display}</div>
      <div className="text-[11px] leading-tight sm:text-sm text-slate-600 dark:text-[#8b949e]">{item.label}</div>
    </div>
  );
}

export default function About() {
  const { t } = useLang();
  const DATA = useData();
  const [statsRef, statsIn] = useInView();
  const facts = Object.entries(DATA.aboutFacts || {});

  return (
    <section id="tentang" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <Reveal className="mb-10 space-y-1.5">
        <p className="font-mono text-xs text-gh-blue">{t('about.eyebrow')}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
          {DATA.aboutTitle}
        </h2>
      </Reveal>

      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal
            className="spotlight lg:col-span-8 bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-6 sm:p-7 flex items-center"
            delay={60}
          >
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#c9d1d9] leading-relaxed">
              {DATA.about}
            </p>
          </Reveal>

          <div ref={statsRef} className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-3">
            {(DATA.stats || []).map((item, i) => (
              <Reveal key={i} delay={120 + i * 70}>
                <Stat
                  item={item}
                  start={statsIn}
                  style={STAT_STYLES[i % STAT_STYLES.length]}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {facts.map(([key, value], i) => {
            const style = FACT_STYLES[i % FACT_STYLES.length];
            return (
              <Reveal
                key={key}
                className={`spotlight bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-5 transition-colors ${style.hover}`}
                delay={80 + i * 80}
              >
                <div className={`font-mono text-[11px] font-semibold mb-2 ${style.text}`}>
                  {key.toUpperCase()}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8b949e] leading-relaxed">
                  {value}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

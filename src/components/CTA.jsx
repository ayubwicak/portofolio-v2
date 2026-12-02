import { useLang } from '../i18n';
import Reveal from './Reveal';

export default function CTA() {
  const { t } = useLang();
  return (
    <Reveal
      className="cta-glow spotlight rounded-2xl bg-gradient-to-r from-gh-blue/10 via-gh-purple/10 to-gh-green/10 border border-slate-200 dark:border-gh-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      delay={100}
    >
      <div className="space-y-1">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#e6edf3]">
          {t('cta.title')}
        </h3>
        <p className="text-sm text-slate-600 dark:text-[#8b949e]">
          {t('cta.text')}
        </p>
      </div>
      <a
        href="#kontak"
        data-magnetic
        data-ripple
        className="btn-sheen shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium text-white bg-gh-blue hover:bg-blue-500 transition-colors"
      >
        {t('cta.button')} &rarr;
      </a>
    </Reveal>
  );
}

import { useData } from '../i18n';
import Reveal from './Reveal';

export default function Testimonials() {
  const DATA = useData();
  const quotes = Array.isArray(DATA.testimonials) ? DATA.testimonials : [];
  const quote = quotes.find((item) => item.n === 'Kent Beck') || quotes[quotes.length - 1];

  if (!quote) return null;

  return (
    <Reveal
      as="blockquote"
      className="spotlight bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-6 sm:p-8 font-mono text-sm sm:text-base"
    >
      <div className="text-slate-400 dark:text-[#484f58]">/**</div>
      <p className="pl-4 text-slate-800 dark:text-[#e6edf3] leading-relaxed">
        * &quot;{quote.q}&quot;
      </p>
      <footer className="pl-4 mt-2 text-xs text-slate-500 dark:text-[#8b949e]">
        * <span className="text-gh-purple">@author</span>{' '}
        <span className="text-gh-blue">{quote.n}</span> — {quote.r}
      </footer>
      <div className="text-slate-400 dark:text-[#484f58] mt-1">*/</div>
    </Reveal>
  );
}

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion, useTilt, useToast } from '../shared';
import { useData, useLang } from '../i18n';
import Reveal from './Reveal';
import HeroParticles from './HeroParticles';

const buildConfigLines = (DATA) => [
  <span className="text-[#8b949e]">// Developer Configuration</span>,
  <>
    <span className="text-gh-purple">export const</span>{' '}
    <span className="text-gh-blue">developer</span>{' '}
    <span className="text-[#8b949e]">=</span> {'{'}
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">name</span>: <span className="text-gh-green">&quot;{DATA.name}&quot;</span>,
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">role</span>: <span className="text-gh-green">&quot;Software Developer&quot;</span>,
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">stack</span>: [<span className="text-gh-green">&quot;React&quot;</span>,{' '}
    <span className="text-gh-green">&quot;Laravel&quot;</span>,{' '}
    <span className="text-gh-green">&quot;Python&quot;</span>,{' '}
    <span className="text-gh-green">&quot;PostgreSQL&quot;</span>],
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">focus</span>: [<span className="text-gh-green">&quot;Clean Code&quot;</span>,{' '}
    <span className="text-gh-green">&quot;QA &amp; Testing&quot;</span>,{' '}
    <span className="text-gh-green">&quot;AI/ML&quot;</span>],
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">location</span>: <span className="text-gh-green">&quot;Indonesia&quot;</span>,
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">status</span>: <span className="text-gh-yellow">&quot;Available for work&quot;</span>,
  </>,
  <>
    {'  '}
    <span className="text-[#79c0ff]">openToCollaborate</span>:{' '}
    <span className="text-gh-purple">true</span>
  </>,
  '};',
];

export default function Hero() {
  const toast = useToast();
  const { lang, t } = useLang();
  const DATA = useData();
  const reduce = usePrefersReducedMotion();
  const tilt = useTilt(8);
  const ROLES =
    Array.isArray(DATA.roles) && DATA.roles.length ? DATA.roles : [DATA.role];
  const CONFIG_LINES = buildConfigLines(DATA);
  const INITIAL_TERMINAL = (
    <div className="text-[#8b949e]">
      awic-shell v1.0 — {lang === 'en' ? 'type' : 'ketik'}{' '}
      <span className="text-gh-blue">help</span>{' '}
      {lang === 'en' ? 'or click a quick command below.' : 'atau klik perintah cepat di bawah.'}
    </div>
  );
  const [role, setRole] = useState(ROLES[0]);
  const [tab, setTab] = useState('config');
  const [lines, setLines] = useState([{ id: 0, content: INITIAL_TERMINAL, delay: 0 }]);
  const [input, setInput] = useState('');
  const [spread, setSpread] = useState({ blue: false, purple: false });
  const nextId = useRef(1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  /* ===== Reset pesan awal terminal saat bahasa berganti ===== */
  useEffect(() => {
    setLines([{ id: nextId.current++, content: INITIAL_TERMINAL, delay: 0 }]);
  }, [lang]);

  /* ===== Efek ketik peran bergantian ===== */
  useEffect(() => {
    if (reduce || ROLES.length === 0) {
      setRole(ROLES[0]);
      return;
    }
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer;

    const step = () => {
      const word = ROLES[wordIdx];
      if (!deleting) {
        charIdx++;
        setRole(word.slice(0, charIdx));
        if (charIdx >= word.length) {
          deleting = true;
          timer = setTimeout(step, 2300);
        } else {
          timer = setTimeout(step, 65);
        }
      } else {
        charIdx--;
        setRole(word.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % ROLES.length;
          timer = setTimeout(step, 320);
        } else {
          timer = setTimeout(step, 35);
        }
      }
    };

    setRole('');
    timer = setTimeout(step, 450);
    return () => clearTimeout(timer);
  }, [reduce]);

  /* ===== Buka terminal dari command palette ===== */
  useEffect(() => {
    const openTerminal = () => setTab('terminal');
    window.addEventListener('awic:open-terminal', openTerminal);
    return () => window.removeEventListener('awic:open-terminal', openTerminal);
  }, []);

  useEffect(() => {
    if (tab !== 'terminal') return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [tab]);

  /* ===== Auto-scroll terminal ===== */
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const pushLine = (content, delay = 0) => {
    const id = nextId.current++;
    setLines((prev) => [...prev, { id, content, delay }]);
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([{ id: nextId.current++, content: INITIAL_TERMINAL, delay: 0 }]);
      return;
    }

    pushLine(
      <>
        <span className="text-gh-green">ayub@awic:~$</span>{' '}
        <span className="text-[#e6edf3]">{cmd}</span>
      </>
    );

    let response = [];
    switch (cmd) {
      case 'help':
        response =
          lang === 'en'
            ? [
                <span className="text-gh-blue">Available commands:</span>,
                '  whoami   - Short profile',
                '  skills   - Main tech stack',
                '  projects - List of GitHub repositories',
                '  test     - Run a pytest simulation',
                '  contact  - Contact info',
                '  clear    - Clear the terminal',
              ]
            : [
                <span className="text-gh-blue">Perintah tersedia:</span>,
                '  whoami   - Profil singkat',
                '  skills   - Tech stack utama',
                '  projects - Daftar repositori GitHub',
                '  test     - Jalankan simulasi pytest',
                '  contact  - Info kontak',
                '  clear    - Bersihkan terminal',
              ];
        break;
      case 'whoami':
        response = [
          <>
            <span className="text-[#e6edf3]">{DATA.name}</span> — Software Developer &amp; QA
            Enthusiast.
          </>,
          lang === 'en'
            ? 'Informatics student at UTDI | RPL graduate of SMKN 1 Jatiroto.'
            : 'S1 Informatika UTDI | Alumni RPL SMKN 1 Jatiroto.',
        ];
        break;
      case 'skills':
        response = [
          'Frontend : HTML, CSS, JS, React, Tailwind CSS, Bootstrap',
          'Backend  : Node.js, Express, PHP, Laravel, Python, FastAPI',
          'QA & ML  : pytest, API Testing, OpenCV, scikit-learn',
        ];
        break;
      case 'projects':
        response = DATA.projects.map((p, i) => `${i + 1}. ${p.name} (${p.lang})`);
        break;
      case 'test':
        response = [
          '================ test session starts ================',
          'collected 4 items',
          <>
            tests/test_clean_code.py     <span className="text-gh-green">PASSED [ 25%]</span>
          </>,
          <>
            tests/test_api_endpoints.py  <span className="text-gh-green">PASSED [ 50%]</span>
          </>,
          <>
            tests/test_ui_responsive.py  <span className="text-gh-green">PASSED [ 75%]</span>
          </>,
          <>
            tests/test_ml_pipeline.py    <span className="text-gh-green">PASSED [100%]</span>
          </>,
          <span className="text-gh-green">✓ 4 passed in 0.41s — 0 errors, 0 warnings</span>,
        ];
        break;
      case 'contact':
        response = [
          <>
            Email : <span className="text-gh-green">{DATA.email}</span>
          </>,
          'Status: Available for work',
        ];
        break;
      default:
        response = [
          <>
            <span className="text-rose-400">bash: {cmd}: command not found.</span>{' '}
            {lang === 'en' ? 'Type' : 'Ketik'}{' '}
            <span className="text-gh-blue">help</span>.
          </>,
        ];
    }

    response.forEach((content, idx) => pushLine(content, idx * 55));
  };

  const submitTerminal = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const downloadCv = () => {
    toast(t('hero.downloadToast'));
  };

  return (
    <section
      id="beranda"
      className="relative isolate w-full overflow-hidden py-10 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-bg-fade pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span
          className={`hero-aurora hero-aurora--blue ${spread.blue ? 'aurora-active' : ''}`}
          onClick={() => setSpread({ blue: true, purple: false })}
        />
        <span
          className={`hero-aurora hero-aurora--purple ${spread.purple ? 'aurora-active' : ''}`}
          onClick={() => setSpread({ blue: false, purple: true })}
        />
        <HeroParticles />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-enter flex flex-wrap items-center gap-2.5" style={{ '--hero-delay': '50ms' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gh-green/10 border border-gh-green/30 font-mono text-xs text-emerald-700 dark:text-gh-green">
              <span className="relative w-1.5 h-1.5 rounded-full bg-gh-green status-pulse" />
              <span>{t('hero.available')}</span>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 dark:bg-gh-surface border border-slate-200 dark:border-gh-border font-mono text-[11px] text-slate-500 dark:text-[#8b949e]">
              Yogyakarta, ID
            </span>
          </div>

          <div className="hero-enter space-y-2" style={{ '--hero-delay': '140ms' }}>
            <h1
              data-text={DATA.name.toUpperCase()}
              className="glitch-text text-[1.75rem] leading-tight sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-[#e6edf3] break-words"
            >
              {DATA.name.toUpperCase()}
            </h1>
            <p className="font-mono text-lg sm:text-xl font-medium text-gh-blue min-h-[28px]">
              <span>{role}</span>
              <span className="typing-cursor" aria-hidden="true">
                _
              </span>
            </p>
          </div>

          <p
            className="hero-enter text-sm sm:text-base text-slate-600 dark:text-[#8b949e] leading-relaxed max-w-xl"
            style={{ '--hero-delay': '230ms' }}
          >
            {DATA.sub}
          </p>

          <div className="hero-enter flex flex-wrap items-center gap-3 pt-1" style={{ '--hero-delay': '320ms' }}>
            <a
              href="#proyek"
              data-magnetic
              data-ripple
              className="btn-sheen group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium text-white bg-gh-blue hover:bg-blue-500 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
            >
              <span>{t('hero.viewProjects')}</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href={DATA.cv}
              download
              onClick={downloadCv}
              data-magnetic
              data-ripple
              className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium text-slate-700 dark:text-[#e6edf3] bg-white dark:bg-gh-surface border border-slate-300 dark:border-gh-border hover:border-gh-blue dark:hover:border-gh-blue hover:-translate-y-0.5 transition-all duration-200"
            >
              <svg className="w-4 h-4 text-gh-blue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
              </svg>
              <span>{t('hero.downloadCv')}</span>
            </a>
          </div>
        </div>

        <div className="hero-enter lg:col-span-5 flex justify-center lg:justify-end" style={{ '--hero-delay': '200ms' }}>
          <div
            ref={tilt.ref}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            onBlur={tilt.onBlur}
            className="tilt spotlight group w-full max-w-[330px] p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border"
          >
            <div className="hero-photo overflow-hidden rounded-xl border border-slate-200/80 dark:border-gh-border/80 bg-slate-100 dark:bg-gh-bg aspect-[4/5]">
              <img
                src={DATA.photo}
                alt={`${t('hero.profileAlt')} ${DATA.name}`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    'https://placehold.co/480x600/161b22/58a6ff?text=Ayub+Wicaksono';
                }}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>

      <Reveal
        className="relative z-10 mx-auto mt-8 w-full max-w-6xl px-4 sm:mt-16 sm:px-6"
        delay={120}
      >
        <div className="spotlight rounded-2xl bg-[#0d1117] border border-gh-border shadow-2xl overflow-hidden text-[#e6edf3]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-gh-surface border-b border-gh-border sm:px-4 sm:py-3">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] sm:w-3 sm:h-3" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] sm:w-3 sm:h-3" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] sm:w-3 sm:h-3" />
            </div>

            <div className="flex min-w-0 items-center gap-1 overflow-x-auto font-mono text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => setTab('config')}
                className={
                  tab === 'config'
                    ? 'shrink-0 whitespace-nowrap px-2 py-1 rounded-md bg-gh-bg text-gh-blue border border-gh-border transition-all active:scale-95 sm:px-3'
                    : 'shrink-0 whitespace-nowrap px-2 py-1 rounded-md text-[#8b949e] hover:text-[#e6edf3] border border-transparent transition-all active:scale-95 sm:px-3'
                }
              >
                ayub.config.ts
              </button>
              <button
                type="button"
                onClick={() => setTab('terminal')}
                className={
                  tab === 'terminal'
                    ? 'shrink-0 whitespace-nowrap px-2 py-1 rounded-md bg-gh-bg text-gh-green border border-gh-border transition-all active:scale-95 sm:px-3'
                    : 'shrink-0 whitespace-nowrap px-2 py-1 rounded-md text-[#8b949e] hover:text-[#e6edf3] border border-transparent transition-all active:scale-95 sm:px-3'
                }
              >
                bash — terminal
              </button>
            </div>
          </div>

          <div
            className={`${
              tab === 'config' ? 'block' : 'hidden'
            } p-3 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-6 overflow-x-auto`}
          >
            <div className="flex gap-3 sm:gap-4">
              <div className="hidden select-none text-right text-[#484f58] sm:flex sm:flex-col">
                {CONFIG_LINES.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <pre className="min-w-0 flex-1 overflow-x-auto code-block">
                <code>
                  {CONFIG_LINES.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </code>
              </pre>
            </div>
            <div className="mt-4 pt-3 border-t border-gh-border flex items-center justify-between text-[11px] text-[#8b949e]">
              <span>TypeScript • UTF-8</span>
              <button
                type="button"
                onClick={() => setTab('terminal')}
                className="text-gh-green hover:underline transition-transform hover:translate-x-0.5"
              >
                {t('hero.openTerminal')} &rarr;
              </button>
            </div>
          </div>

          <div
            className={`${
              tab === 'terminal' ? 'flex' : 'hidden'
            } p-3 sm:p-5 font-mono text-[11px] sm:text-[13px] flex-col h-[260px] sm:h-[290px]`}
          >
            <div
              ref={outputRef}
              className="flex-1 overflow-y-auto space-y-2 pr-1 whitespace-pre-wrap"
            >
              {lines.map((line) => (
                <div
                  key={line.id}
                  className="animate-card-in"
                  style={{ animationDelay: `${line.delay}ms` }}
                >
                  {line.content}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 py-2.5 border-t border-gh-border mt-2">
              {['help', 'whoami', 'skills', 'projects', 'test', 'contact', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className={`px-2 py-0.5 rounded bg-gh-surface hover:bg-[#21262d] border border-gh-border text-[11px] transition-all hover:-translate-y-0.5 active:scale-90 ${
                    cmd === 'test'
                      ? 'text-gh-green'
                      : cmd === 'clear'
                        ? 'text-[#8b949e]'
                        : 'text-[#c9d1d9]'
                  }`}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <form onSubmit={submitTerminal} className="flex items-center gap-2 pt-1">
              <span className="text-gh-green shrink-0">ayub@awic:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                placeholder={t('hero.terminalPlaceholder')}
                className="w-full bg-transparent text-[#e6edf3] placeholder-[#484f58] focus:outline-none"
              />
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

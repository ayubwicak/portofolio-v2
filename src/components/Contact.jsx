import { useState } from 'react';
import { Icon, copyText, useToast } from '../shared';
import { useData, useLang } from '../i18n';
import Reveal from './Reveal';

export default function Contact() {
  const { t } = useLang();
  const DATA = useData();
  const contacts = Array.isArray(DATA.contact) ? DATA.contact : [];
  const emailAddr =
    DATA.email || contacts.find((c) => c.label.toLowerCase() === 'email')?.value || '';
  const github =
    contacts.find((c) => c.label.toLowerCase() === 'github') || {
      href: 'https://github.com',
      value: 'GitHub',
    };
  const linkedin =
    contacts.find((c) => c.label.toLowerCase() === 'linkedin') || {
      href: 'https://linkedin.com',
      value: 'LinkedIn',
    };
  const toast = useToast();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const copyEmail = async () => {
    const ok = await copyText(emailAddr);
    toast(
      ok
        ? `${t('contact.copyPlain')} ${emailAddr} ${t('contact.copyOk')}`
        : `${t('contact.copyPlain')}: ${emailAddr}`
    );
  };

  const send = (e) => {
    e.preventDefault();
    const nameVal = name.trim();
    const msgVal = message.trim();
    if (!nameVal || !msgVal) {
      setError(
        !nameVal && !msgVal
          ? t('contact.errorBoth')
          : !nameVal
            ? t('contact.errorName')
            : t('contact.errorMessage')
      );
      return;
    }
    setError('');
    const subject = `${t('contact.mailSubject')} ${nameVal}`;
    const body = `${t('contact.mailGreeting')}\n\n${t('contact.mailName')}: ${nameVal}\n\n${msgVal}`;
    toast(t('contact.toastOpening'));
    window.location.href = `mailto:${emailAddr}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="kontak" className="py-12 sm:py-16 border-t border-slate-200 dark:border-gh-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs text-gh-blue">{t('contact.eyebrow')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6edf3] tracking-tight">
              {t('contact.title')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#8b949e] leading-relaxed">
              {t('contact.lead')}
            </p>
          </div>

          <div className="spotlight bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] text-slate-400 dark:text-[#8b949e]">
                  EMAIL
                </div>
                <div className="font-mono text-sm text-slate-800 dark:text-[#e6edf3] break-all">
                  {emailAddr}
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="shrink-0 px-3 py-1.5 rounded-lg font-mono text-xs bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors"
              >
                {t('contact.copyEmail')}
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-gh-border grid grid-cols-2 gap-3 font-mono text-xs">
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors"
              >
                <Icon name="github" className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-gh-bg border border-slate-200 dark:border-gh-border hover:border-gh-blue transition-colors"
              >
                <Icon name="linkedin" className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal
          className="spotlight lg:col-span-7 bg-white dark:bg-gh-surface border border-slate-200 dark:border-gh-border rounded-2xl p-6 sm:p-7"
          delay={120}
        >
          <form onSubmit={send} className="space-y-4">
            <div>
              <label
                htmlFor="input-nama"
                className="block font-mono text-xs text-slate-600 dark:text-[#8b949e] mb-1.5"
              >
                {t('contact.name')}
              </label>
              <input
                id="input-nama"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('contact.namePlaceholder')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-gh-bg border border-slate-200 dark:border-gh-border text-sm focus:outline-none focus:border-gh-blue transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="input-pesan"
                className="block font-mono text-xs text-slate-600 dark:text-[#8b949e] mb-1.5"
              >
                {t('contact.message')}
              </label>
              <textarea
                id="input-pesan"
                rows="4"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('contact.messagePlaceholder')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-gh-bg border border-slate-200 dark:border-gh-border text-sm focus:outline-none focus:border-gh-blue transition-colors resize-none"
              />
            </div>

            {error && (
              <p className="font-mono text-xs text-rose-500" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              data-magnetic
              data-ripple
              className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium text-white bg-gh-blue hover:bg-blue-500 transition-colors"
            >
              <span>{t('contact.send')}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

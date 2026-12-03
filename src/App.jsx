import { useCallback, useEffect, useState } from 'react';
import { DATA } from './data';
import { ToastProvider, useMagnetic, useRipple, useSpotlight } from './shared';
import { LanguageProvider } from './i18n';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Certificates from './components/Certificates';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';
import BackToTop from './components/BackToTop';



function PortfolioApp() {
  useSpotlight();
  useMagnetic();
  useRipple();
  const [modal, setModal] = useState(null);
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  const openProject = useCallback(
    (index, dir) => setModal({ mode: 'gh-detail', index, dir }),
    []
  );
  const openCert = useCallback(
    (index, dir) => setModal({ mode: 'cert-detail', index, dir }),
    []
  );
  const closeModal = useCallback(() => setModal(null), []);
  const navigateModal = useCallback(
    (index, dir) => setModal((prev) => (prev ? { ...prev, index, dir } : prev)),
    []
  );

  const toggleTheme = useCallback(() => setDark((prev) => !prev), []);

  /* Judul halaman */
  useEffect(() => {
    const roleTitle = (DATA.roles?.[0] || DATA.role || '').replace(/\.$/, '');
    document.title = `${DATA.name} — ${roleTitle}`;
  }, []);

  /* Sinkronkan tema ke <html> dan localStorage */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* localStorage bisa diblokir */
    }
  }, [dark]);

  /* Progress bar scroll */
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const denominator = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, (window.scrollY || 0) / denominator));
      const progress = document.getElementById('scroll-progress');
      if (progress) progress.style.width = `${ratio * 100}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
        <div
          id="scroll-progress"
          className="h-full w-0 bg-gradient-to-r from-gh-blue via-gh-purple to-gh-green transition-[width] duration-75 ease-out"
        />
      </div>

      
      <Nav dark={dark} onToggleTheme={toggleTheme} />
      

      <div data-lang-scope className="flex flex-1 flex-col">
        {/* Hero berada di luar <main> agar layer efek bisa full width. */}
        <Hero />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
          <About />
          <Portfolio onOpen={openProject} />
          <Certificates onOpen={openCert} />
          <Skills onOpen={openProject} />
          <Resume />
          <section className="py-8 sm:py-10 space-y-6">
            <Testimonials />
            <CTA />
          </section>
          <Contact />
        </main>
      </div>

      <Footer />
      <BackToTop />
      <Modal modal={modal} onClose={closeModal} onNavigate={navigateModal} />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <PortfolioApp />
      </ToastProvider>
    </LanguageProvider>
  );
}

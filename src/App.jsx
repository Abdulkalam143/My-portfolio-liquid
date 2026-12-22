import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Resume from './components/Resume.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const notify = useCallback((message) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setToast({ id: Date.now(), message });
    timerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="ambient-grain" aria-hidden="true" />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <div className="section-divider" aria-hidden="true" />
          <About />
          <div className="section-divider" aria-hidden="true" />
          <Skills />
          <div className="section-divider" aria-hidden="true" />
          <Projects onNotify={notify} />
          <div className="section-divider" aria-hidden="true" />
          <Contact onNotify={notify} />
          <div className="section-divider" aria-hidden="true" />
          <Resume />
        </main>

        <Footer />

        {/* Global optical glass toast notification */}
        <div className="toast-region" aria-live="polite" aria-atomic="true">
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                className="toast-pill"
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>{toast.message}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import '../styles/navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
];

const NAV_OFFSET = 84;

/**
 * Floating transparent Liquid Glass navigation bar with deterministic routing.
 * - Explicit smooth scrollTo() with click-lock prevents active pill bounce
 * - Deterministic scroll-spy accurately locks Home at top & Resume at bottom
 * - Syncs with URL hash on initial load and browser Back/Forward (hashchange)
 */
export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const lockUntilRef = useRef(0);
  const rafRef = useRef(null);

  const scrollToSection = useCallback((id, behavior = 'smooth') => {
    setActiveId(id);
    setMenuOpen(false);
    lockUntilRef.current = behavior === 'smooth' ? Date.now() + 900 : Date.now() + 100;

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
    window.scrollTo({ top, behavior });
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
    scrollToSection(id, 'smooth');
  };

  // Deterministic scroll-spy throttled via rAF
  useEffect(() => {
    const computeActive = () => {
      rafRef.current = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 36);

      // Don't overwrite the clicked destination while smooth-scrolling to it
      if (Date.now() < lockUntilRef.current) return;

      // Always lock Home near top
      if (scrollY < 160) {
        setActiveId('home');
        return;
      }

      // Always lock Resume when scrolled near the bottom of the page
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 64) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      // Pick the last section whose top edge has crossed the active probe line
      const probeY = 180;
      let current = 'home';
      for (let i = 0; i < NAV_ITEMS.length; i += 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = NAV_ITEMS[i].id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(computeActive);
      }
    };

    const onScrollEnd = () => {
      lockUntilRef.current = 0;
      computeActive();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    computeActive();

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, []);

  // Support direct hash URLs (e.g. /#resume) and browser Back/Forward
  useEffect(() => {
    const syncFromHash = (behavior = 'auto') => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && NAV_ITEMS.some((item) => item.id === hashId)) {
        scrollToSection(hashId, behavior);
      }
    };

    if (window.location.hash) {
      window.requestAnimationFrame(() => syncFromHash('auto'));
    }

    const onHashChange = () => syncFromHash('smooth');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToSection]);

  // Close mobile drawer on Escape key and lock background scrolling
  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar-wrapper ${isScrolled ? 'is-scrolled' : ''}`}>
        <motion.nav
          className="navbar-pill"
          aria-label="Primary navigation"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label="Shaik Abdul Kalam — Back to top"
          >
            <span className="nav-monogram" aria-hidden="true">
              SK
            </span>
            <span className="nav-brand-text">
              <span>Abdul Kalam</span>
              <small>Full Stack Dev</small>
            </span>
          </a>

          <ul className="nav-links" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="nav-link-item">
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <a
              href="#contact"
              className="nav-cta"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="nav-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="mobile-menu-panel"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="mobile-menu-list" role="list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`mobile-menu-link ${activeId === item.id ? 'is-active' : ''}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="btn-glass btn-primary-glass mobile-menu-cta"
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                <span>Start a Conversation</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Award, GraduationCap, Sparkles } from 'lucide-react';
import '../styles/hero.css';

const EASE_APPLE = [0.22, 1, 0.36, 1];

/**
 * Subtle magnetic glass CTA button (pure GPU translate3d, zero layout shift).
 */
function MagneticButton({ href, className, children }) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      el.style.transition = 'none';
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.transition = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </a>
  );
}

/**
 * Minimal, serene, ultra-transparent Liquid Glass Hero.
 * Centered optical crystal panel with zero distracting 3D cubes/rings
 * and locked 144Hz compositor performance.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const spotlightRef = useRef(null);
  const frameRef = useRef(null);

  // Demand-driven overhead optical spotlight orb following pointer (zero idle CPU)
  useEffect(() => {
    const section = sectionRef.current;
    const spotlight = spotlightRef.current;
    if (!section || !spotlight) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let rect = section.getBoundingClientRect();
    let targetX = rect.width * 0.5;
    let targetY = rect.height * 0.44;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    spotlight.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.1;
      currentY += dy * 0.1;
      spotlight.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      scheduleTick();
    };

    const handleResize = () => {
      rect = section.getBoundingClientRect();
    };

    section.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', handleMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleFramePointerMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section"
      aria-label="Introduction"
    >
      <div className="hero-horizon" aria-hidden="true" />
      <div ref={spotlightRef} className="hero-spotlight-orb" aria-hidden="true" />

      <motion.div
        ref={frameRef}
        className="hero-glass-frame"
        onPointerMove={handleFramePointerMove}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_APPLE }}
      >
        <span className="hero-glass-meniscus" aria-hidden="true" />
        <span className="hero-glass-sheen" aria-hidden="true" />

        <div className="hero-content">
          <motion.div
            className="hero-status-pill"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_APPLE }}
          >
            <span className="status-pulse" aria-hidden="true" />
            <span>Open to Software Development Opportunities</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_APPLE }}
          >
            <span className="hero-greeting">Hello, I&apos;m</span>
            <span className="name-slider-mask">
              <span className="name-slider">Shaik Abdul Kalam.</span>
            </span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.2, ease: EASE_APPLE }}
          >
            Java Full Stack Developer.
          </motion.p>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.26, ease: EASE_APPLE }}
          >
            I build modern, interactive, and meaningful digital experiences using clean
            code and creative thinking.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.32, ease: EASE_APPLE }}
          >
            <MagneticButton href="#projects" className="btn-glass btn-primary-glass">
              <span>Explore Projects</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact" className="btn-glass btn-secondary-glass">
              <span>Get in Touch</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </MagneticButton>
          </motion.div>

          <div className="hero-meta-strip" aria-label="Profile highlights">
            <span className="hero-meta-item">
              <GraduationCap size={14} aria-hidden="true" />
              <span>B.Tech · KL University (2025)</span>
            </span>
            <span className="hero-meta-dot" aria-hidden="true" />
            <span className="hero-meta-item">
              <Sparkles size={13} aria-hidden="true" />
              <span>Java · React · MySQL</span>
            </span>
            <span className="hero-meta-dot" aria-hidden="true" />
            <span className="hero-meta-item">
              <Award size={13} aria-hidden="true" />
              <span>CGPA 7.66</span>
            </span>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.54, delay: 0.48, ease: EASE_APPLE }}
      >
        <span className="scroll-capsule" aria-hidden="true">
          <span className="scroll-capsule-dot" />
        </span>
        <span>Scroll</span>
      </motion.a>
    </section>
  );
}

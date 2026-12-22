import { ArrowUp } from 'lucide-react';

/**
 * Minimal optical glass footer with quick navigation and back-to-top control.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.history.pushState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    window.history.pushState(null, '', `#${id}`);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 84);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">Shaik Abdul Kalam</span>
          <span className="footer-meta">
            Java Full Stack Developer · Designed with Liquid Glass optics
          </span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Home</a>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a>
          <a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')}>Skills</a>
          <a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')}>Projects</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a>
          <a href="#resume" onClick={(e) => handleLinkClick(e, 'resume')}>Resume</a>
        </nav>

        <button
          type="button"
          className="footer-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

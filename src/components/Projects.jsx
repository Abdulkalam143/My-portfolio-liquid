import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  X,
} from 'lucide-react';
import '../styles/projects.css';

function GitHubIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const EASE_APPLE = [0.22, 1, 0.36, 1];

const PROJECTS = [
  {
    id: 'cinepass',
    index: '01',
    title: 'CinePass',
    subtitle: 'Movie Ticket Booking Platform',
    description:
      'A responsive movie ticket booking experience featuring region-aware movie browsing, nearby theater discovery, an interactive 8×12 curved seat selection grid, countdown hold timer, and smooth checkout confirmation.',
    image: '/images/cinepass.jpg',
    imageAlt: 'CinePass movie ticket booking interface mockup showing curved seat selection',
    tags: ['React.js', 'Vite', 'JavaScript', 'CSS3', 'Framer Motion'],
    highlights: [
      'Interactive 8×12 seat layout with tiered pricing',
      'Live showtime selection & 5-minute booking timer',
      'Location-based movie browsing & search filters',
      'Responsive dark glass UI across devices',
    ],
    githubUrl: 'https://github.com/Abdulkalam143/CinePass',
    liveUrl: 'https://cineepass.netlify.app/',
  },
  {
    id: 'explore-india',
    index: '02',
    title: 'Explore India',
    subtitle: 'Tourism Exploration Website',
    description:
      'A visually rich tourism discovery platform designed to showcase iconic Indian destinations, cultural heritage, and travel highlights through immersive editorial cards and smooth browsing flows.',
    image: '/images/explore-india.jpg',
    imageAlt: 'Explore India tourism website interface showing Taj Mahal and destination cards',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    highlights: [
      'Destination showcase cards for iconic regions',
      'Editorial layout crafted for effortless scanning',
      'Smooth hover choreography and visual depth',
      'Mobile-friendly navigation and responsive grids',
    ],
    githubUrl: '', // Placeholder — add repository URL when ready
    liveUrl: '', // Placeholder — add live deployment URL when ready
  },
  {
    id: 'spotify-clone',
    index: '03',
    title: 'Spotify Clone',
    subtitle: 'Music Streaming UI',
    description:
      'A sleek dark-mode music streaming interface focused on spatial hierarchy, playlist navigation, album browsing, and a persistent translucent audio player bar inspired by modern media apps.',
    image: '/images/spotify-clone.jpg',
    imageAlt: 'Spotify Clone dark glass music streaming UI mockup with player controls',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    highlights: [
      'Clean sidebar navigation and curated library views',
      'Floating glass bottom playback control bar',
      'Refined dark theme with subtle motion feedback',
      'Adaptive layout for desktop, tablet, and mobile',
    ],
    githubUrl: 'https://github.com/Abdulkalam143/Spotify-Clone-UI',
    liveUrl: '', // Placeholder — add live deployment URL when ready
  },
  {
    id: 'todo-list',
    index: '04',
    title: 'To-Do List',
    subtitle: 'Task Management Application',
    description:
      'A focused productivity application for creating, organizing, completing, and managing daily tasks with a crisp minimal interface, tactile micro-interactions, and distraction-free clarity.',
    image: '/images/todo-app.jpg',
    imageAlt: 'To-Do List liquid glass task management application mockup',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM State'],
    highlights: [
      'Instant task creation, completion toggle, and removal',
      'Clean state updates for snappy everyday usage',
      'Minimal translucent cards for low visual friction',
      'Works smoothly on both mobile and desktop screens',
    ],
    githubUrl: 'https://github.com/Abdulkalam143/To-Do-List-App',
    liveUrl: '', // Placeholder — add live deployment URL when ready
  },
];

/**
 * Interactive 3D-tilt Liquid Glass Project Card.
 */
function ProjectCard({ project, index, onPreview, onPlaceholderClick }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const allowTilt =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      if (allowTilt) {
        const rotateX = (0.5 - py) * 5.5;
        const rotateY = (px - 0.5) * 5.5;
        el.style.transition = 'box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
      }
    });
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.transition =
      'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <motion.article
      ref={cardRef}
      className="liquid-glass project-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay: index * 0.03, ease: EASE_APPLE }}
    >
      <span className="glass-glint" aria-hidden="true" />

      <div
        className="project-media"
        onClick={() => onPreview(project)}
        role="button"
        tabIndex={0}
        aria-label={`Open quick preview for ${project.title}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(project);
          }
        }}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          className="project-image"
          loading="lazy"
          decoding="async"
        />
        <div className="project-media-vignette" aria-hidden="true" />
        <span className="project-index">{project.index}</span>
        <span className="project-preview-trigger" aria-hidden="true">
          <Eye size={14} />
          Quick View
        </span>
      </div>

      <div className="project-body">
        <div className="project-heading">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-subtitle">{project.subtitle}</span>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-tags" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass btn-secondary-glass project-btn"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn-glass btn-secondary-glass project-btn project-btn--placeholder"
              onClick={() => onPlaceholderClick(project.title, 'GitHub repository')}
            >
              <GitHubIcon size={16} />
              <span>GitHub Link Soon</span>
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass btn-primary-glass project-btn"
            >
              <span>Live Demo</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="btn-glass btn-primary-glass project-btn project-btn--placeholder"
              onClick={() => onPlaceholderClick(project.title, 'Live demo')}
            >
              <span>Live Demo Soon</span>
              <ExternalLink size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ onNotify }) {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handlePlaceholderClick = (title, label) => {
    onNotify?.(`${title}: ${label} link is a placeholder — update it in Projects.jsx.`);
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: EASE_APPLE }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Selected Work</span>
          </span>
          <h2 id="projects-heading" className="section-title">
            Featured projects.
          </h2>
          <p className="section-subtitle">
            Applications crafted with attention to usability, clean state flow, and
            refined visual polish. Click any preview to inspect highlights.
          </p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onPreview={setSelectedProject}
              onPlaceholderClick={handlePlaceholderClick}
            />
          ))}
        </div>
      </div>

      {/* Liquid Glass Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.36, ease: EASE_APPLE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>

              <div className="modal-media">
                <img src={selectedProject.image} alt={selectedProject.imageAlt} />
              </div>

              <div className="modal-body">
                <div>
                  <p className="project-subtitle">{selectedProject.subtitle}</p>
                  <h3 id="project-modal-title" className="modal-title">
                    {selectedProject.title}
                  </h3>
                </div>

                <p className="project-description">{selectedProject.description}</p>

                <ul className="modal-highlights">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass btn-secondary-glass project-btn"
                    >
                      <GitHubIcon size={16} />
                      <span>View Source on GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn-glass btn-secondary-glass project-btn project-btn--placeholder"
                      onClick={() =>
                        handlePlaceholderClick(selectedProject.title, 'GitHub repository')
                      }
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub Link Soon</span>
                    </button>
                  )}

                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass btn-primary-glass project-btn"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn-glass btn-primary-glass project-btn project-btn--placeholder"
                      onClick={() =>
                        handlePlaceholderClick(selectedProject.title, 'Live demo')
                      }
                    >
                      <span>Live Demo Soon</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

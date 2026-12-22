import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Coffee,
  Database,
  FileCode2,
  GitBranch,
  Palette,
} from 'lucide-react';
import '../styles/skills.css';

function GitHubIcon({ size = 24 }) {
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

const CATEGORIES = ['All', 'Frontend', 'Backend & DB', 'Tools'];

// No invented percentages — concise focus areas and animated optical shimmer signals
const SKILLS = [
  {
    name: 'HTML5',
    category: 'Frontend',
    focus: 'Semantic Structure',
    description: 'Accessible, SEO-friendly document markup engineered cleanly for modern browsers.',
    icon: FileCode2,
    accent: '#FFFFFF',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    focus: 'Layout & Glass Optics',
    description: 'Responsive Flexbox, Grid, custom properties, blur layers, and fluid 144Hz motion.',
    icon: Palette,
    accent: '#FFFFFF',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    focus: 'Modern ES6+ Logic',
    description: 'Asynchronous flows, DOM orchestration, modular patterns, and interactive state logic.',
    icon: Braces,
    accent: '#FFFFFF',
  },
  {
    name: 'React.js',
    category: 'Frontend',
    focus: 'Component Architecture',
    description: 'Reusable hooks, smooth state updates, responsive interfaces, and Framer Motion UI.',
    icon: Atom,
    accent: '#FFFFFF',
  },
  {
    name: 'Java',
    category: 'Backend & DB',
    focus: 'Object-Oriented Core',
    description: 'Structured backend thinking, OOP fundamentals, collections, and clean problem solving.',
    icon: Coffee,
    accent: '#FFFFFF',
  },
  {
    name: 'MySQL',
    category: 'Backend & DB',
    focus: 'Relational Data',
    description: 'Normalized table design, structured queries, joins, and dependable data persistence.',
    icon: Database,
    accent: '#FFFFFF',
  },
  {
    name: 'Git',
    category: 'Tools',
    focus: 'Version Control',
    description: 'Branching workflows, clean commit history, conflict resolution, and safe iteration.',
    icon: GitBranch,
    accent: '#FFFFFF',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    focus: 'Collaboration & Shipping',
    description: 'Remote repositories, pull requests, documentation, and deployment integrations.',
    icon: GitHubIcon,
    accent: '#FFFFFF',
  },
];

/**
 * Individual glass skill card with rAF-throttled 3D perspective tilt & specular sheen.
 */
function SkillCard({ skill, index }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const Icon = skill.icon;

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
        const rotateX = (0.5 - py) * 9;
        const rotateY = (px - 0.5) * 9;
        el.style.transition = 'box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
      }
    });
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.transition =
      'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <motion.article
      layout
      ref={cardRef}
      className="liquid-glass skill-card"
      style={{ '--skill-accent': skill.accent }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, delay: index * 0.02, ease: EASE_APPLE }}
    >
      <span className="glass-glint" aria-hidden="true" />
      <div className="skill-card-top">
        <div className="skill-icon-orb" aria-hidden="true">
          <Icon size={24} strokeWidth={1.7} />
        </div>
        <span className="skill-category-tag">{skill.category}</span>
      </div>

      <div className="skill-info">
        <h3 className="skill-name">{skill.name}</h3>
        <p className="skill-focus">{skill.description}</p>
      </div>

      <div className="skill-signal" aria-hidden="true">
        <span className="signal-track">
          <span className="signal-shimmer" />
        </span>
        <span className="signal-label">{skill.focus}</span>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--center"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: EASE_APPLE }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Technical Stack</span>
          </span>
          <h2 id="skills-heading" className="section-title">
            Tools I build with.
          </h2>
          <p className="section-subtitle">
            Core technologies across frontend interfaces, backend foundations,
            relational databases, and collaborative workflows.
          </p>
        </motion.div>

        {/* Animated Liquid Glass Category Filter */}
        <div className="skills-toolbar" role="tablist" aria-label="Filter skills by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skill-filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-indicator"
                    className="skill-filter-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <SkillCard key={skill.name} skill={skill} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

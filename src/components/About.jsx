import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  Sparkles,
  User,
} from 'lucide-react';
import '../styles/about.css';

const EASE_APPLE = [0.22, 1, 0.36, 1];

const revealVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, delay: delay * 0.4, ease: EASE_APPLE },
  }),
};

const EDUCATION = [
  {
    level: 'B.Tech · Graduation',
    year: '2021 – 2025',
    school: 'KL University, Vijayawada',
    stream: 'Electronics and Communication Engineering',
    scoreLabel: 'CGPA',
    scoreValue: '7.66',
  },
  {
    level: 'Intermediate',
    year: '2021',
    school: 'Sri Chaitanya Junior College, Vijayawada',
    stream: 'MPC',
    scoreLabel: 'Marks',
    scoreValue: '757 / 1000 (75.7%)',
  },
  {
    level: '10th Class · SSC',
    year: '2019',
    school: 'Sri Chaitanya School, Mangalagiri',
    stream: 'Secondary School Certificate',
    scoreLabel: 'CGPA',
    scoreValue: '9.0',
  },
];

/** Updates local specular highlight + smooth 3D perspective tilt on hover */
function updateGlassTilt(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

  if (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const rotateX = (0.5 - py) * 5;
    const rotateY = (px - 0.5) * 5;
    el.style.transition = 'background-color 260ms ease, border-color 260ms ease, box-shadow 260ms ease';
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 6px)`;
  }
}

function resetGlassTilt(e) {
  const el = e.currentTarget;
  el.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms ease, border-color 260ms ease, box-shadow 260ms ease';
  el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
}

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={revealVariants}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>About Me</span>
          </span>
          <h2 id="about-heading" className="section-title">
            Engineering clarity with thoughtful design.
          </h2>
          <p className="section-subtitle">
            A dedicated software developer focused on turning complex ideas into
            responsive, maintainable full-stack applications.
          </p>
        </motion.div>

        <div className="about-grid">
          {/* Introduction Panel */}
          <motion.article
            className="liquid-glass about-card about-card--bio"
            onPointerMove={updateGlassTilt}
            onPointerLeave={resetGlassTilt}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.04}
            variants={revealVariants}
          >
            <span className="glass-glint" aria-hidden="true" />
            <div className="about-card-head">
              <div className="about-icon-badge" aria-hidden="true">
                <User size={20} />
              </div>
              <div>
                <p className="about-card-kicker">Introduction</p>
                <h3 className="about-card-title">Who I Am</h3>
              </div>
            </div>

            <div>
              <p className="about-body">
                I&apos;m <span className="about-highlight">Shaik Abdul Kalam</span>, a
                Java Full Stack Developer who enjoys crafting software that feels fast,
                intuitive, and genuinely useful from the database layer all the way to
                every pixel on screen.
              </p>
              <p className="about-body">
                Whether designing clean React interfaces or writing structured Java and
                SQL logic, I care deeply about readability, reliability, and creating
                seamless user experiences across desktop and mobile devices.
              </p>
            </div>

            <div className="about-pills" aria-label="Core strengths">
              <span className="about-pill">
                <Code2 size={14} aria-hidden="true" />
                Clean Architecture
              </span>
              <span className="about-pill">
                <Layers size={14} aria-hidden="true" />
                Full Stack Mindset
              </span>
              <span className="about-pill">
                <Sparkles size={14} aria-hidden="true" />
                Detail-Driven UI
              </span>
            </div>
          </motion.article>

          {/* Passion Panel */}
          <motion.article
            className="liquid-glass about-card about-card--passion"
            onPointerMove={updateGlassTilt}
            onPointerLeave={resetGlassTilt}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.1}
            variants={revealVariants}
          >
            <span className="glass-glint" aria-hidden="true" />
            <div className="about-card-head">
              <div className="about-icon-badge" aria-hidden="true">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="about-card-kicker">Mindset</p>
                <h3 className="about-card-title">Passion for Development</h3>
              </div>
            </div>

            <p className="about-body">
              Software development excites me because it blends logical problem solving
              with creative expression. I enjoy breaking down real-world workflows into
              smooth, dependable features—learning something sharper with every project,
              refactor, and code review.
            </p>
          </motion.article>

          {/* Full Education Panel — B.Tech, Intermediate, 10th Class */}
          <motion.article
            className="liquid-glass about-card about-card--edu"
            onPointerMove={updateGlassTilt}
            onPointerLeave={resetGlassTilt}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.16}
            variants={revealVariants}
          >
            <span className="glass-glint" aria-hidden="true" />
            <div className="about-card-head">
              <div className="about-icon-badge" aria-hidden="true">
                <GraduationCap size={21} />
              </div>
              <div>
                <p className="about-card-kicker">Education</p>
                <h3 className="about-card-title">Academic Background</h3>
              </div>
            </div>

            <div className="edu-timeline">
              {EDUCATION.map((item) => (
                <div key={item.level} className="edu-item">
                  <div>
                    <div className="edu-item-top">
                      <span className="edu-level">{item.level}</span>
                      <span className="edu-year">{item.year}</span>
                    </div>
                    <h4 className="edu-school" style={{ marginTop: '0.7rem' }}>
                      {item.school}
                    </h4>
                    <p className="edu-stream">{item.stream}</p>
                  </div>

                  <div className="edu-score-row">
                    <span className="edu-score-label">{item.scoreLabel}</span>
                    <span className="edu-score-value">{item.scoreValue}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Career Goals Panel */}
          <motion.article
            className="liquid-glass about-card about-card--goals"
            onPointerMove={updateGlassTilt}
            onPointerLeave={resetGlassTilt}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.2}
            variants={revealVariants}
          >
            <span className="glass-glint" aria-hidden="true" />
            <div className="about-card-head">
              <div className="about-icon-badge" aria-hidden="true">
                <Compass size={20} />
              </div>
              <div>
                <p className="about-card-kicker">Direction</p>
                <h3 className="about-card-title">Career Goals</h3>
              </div>
            </div>

            <ul className="goal-list goal-list--row">
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>
                  Contribute to a collaborative engineering team building scalable,
                  production-ready full-stack web applications.
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>
                  Deepen expertise across Java ecosystems, relational database design,
                  and modern React frontend architecture.
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>
                  Grow into a well-rounded engineer known for clean code, performance
                  awareness, and user-first product craft.
                </span>
              </li>
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

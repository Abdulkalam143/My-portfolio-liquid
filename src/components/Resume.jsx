import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
} from 'lucide-react';
import '../styles/resume.css';

const EASE_APPLE = [0.22, 1, 0.36, 1];
const RESUME_URL = '/Shaik_Abdul_Kalam_Resume.pdf';

const INTERNSHIPS = [
  {
    title: 'Software Engineering Virtual Internship',
    org: 'Goldman Sachs Virtual · 2024',
  },
  {
    title: 'Technology Virtual Internship',
    org: 'Deloitte Virtual · 2024',
  },
];

const CERTIFICATIONS = [
  'Artificial Intelligence and Machine Learning',
  'Huawei Data Communications Certification (TCP/IP)',
  'Goldman Sachs Software Engineering Virtual Experience (2024)',
  'Deloitte Technology Virtual Experience (2024)',
];

/**
 * Dedicated Resume section mounted beside Contact.
 * Hosts and previews Shaik Abdul Kalam's exact uploaded PDF resume.
 */
export default function Resume() {
  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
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
            <span>Resume</span>
          </span>
          <h2 id="resume-heading" className="section-title">
            Curriculum Vitae.
          </h2>
          <p className="section-subtitle">
            Preview my latest resume directly below, open it in a dedicated tab, or
            download the PDF copy.
          </p>
        </motion.div>

        <div className="resume-grid">
          {/* Left Panel: Quick Resume Overview & Download Controls */}
          <motion.div
            className="liquid-glass resume-summary-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: EASE_APPLE }}
          >
            <span className="glass-glint" aria-hidden="true" />

            <div className="resume-card-head">
              <div className="resume-icon-badge" aria-hidden="true">
                <FileText size={20} />
              </div>
              <div>
                <p className="resume-kicker">PDF Document</p>
                <h3 className="resume-title">Shaik Abdul Kalam</h3>
              </div>
            </div>

            <div className="resume-actions">
              <a
                href={RESUME_URL}
                download="Shaik_Abdul_Kalam_Resume.pdf"
                className="btn-glass btn-primary-glass"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass btn-secondary-glass"
              >
                <span>Open Full View</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="resume-block">
              <h4 className="resume-block-title">Virtual Internships</h4>
              <ul className="resume-list">
                {INTERNSHIPS.map((item) => (
                  <li key={item.title}>
                    <Briefcase size={15} aria-hidden="true" />
                    <span>
                      <strong>{item.title}</strong>
                      <br />
                      {item.org}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block">
              <h4 className="resume-block-title">Certifications</h4>
              <ul className="resume-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Panel: Embedded PDF Preview */}
          <motion.div
            className="liquid-glass resume-viewer-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.05, ease: EASE_APPLE }}
          >
            <span className="glass-glint" aria-hidden="true" />

            <div className="resume-viewer-bar">
              <span className="resume-viewer-filename">
                <Award size={14} aria-hidden="true" />
                <span>Shaik_Abdul_Kalam_Resume.pdf</span>
              </span>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-viewer-open"
              >
                <span>New Tab</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>

            <div className="resume-iframe-wrap">
              <iframe
                src={`${RESUME_URL}#toolbar=0&navpanes=0&view=FitH`}
                title="Shaik Abdul Kalam Resume PDF Preview"
                className="resume-iframe"
                loading="lazy"
              />
            </div>

            <p className="resume-mobile-note">
              On some mobile browsers, use &ldquo;Open Full View&rdquo; or &ldquo;Download PDF&rdquo; for the clearest reading experience.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

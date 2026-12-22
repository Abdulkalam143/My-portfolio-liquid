import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import '../styles/contact.css';

function GitHubIcon({ size = 19 }) {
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

function LinkedInIcon({ size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const EASE_APPLE = [0.22, 1, 0.36, 1];

// Verified contact details from Shaik Abdul Kalam's resume
const CONTACT_EMAIL = 'abdulkalamshaik84@gmail.com';
const GITHUB_URL = 'https://github.com/Abdulkalam143';
const LINKEDIN_URL = 'https://www.linkedin.com/in/abdul-kalam-shaik-9ba926372';

function updateGlassSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
}

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [previewReady, setPreviewReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      onNotify?.('Email address copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify?.(`Copy manually: ${CONTACT_EMAIL}`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (previewReady) {
      setPreviewReady(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Intentionally does NOT pretend to send — validates locally and offers mailto draft
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPreviewReady(true);
    onNotify?.('Form validated. No backend is connected — use the email draft button.');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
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
            <span>Contact</span>
          </span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s build something meaningful.
          </h2>
          <p className="section-subtitle">
            Interested in collaborating, hiring for a full-stack role, or discussing
            a project? Reach out directly through the channels below.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left Column: Direct Channels */}
          <motion.div
            className="contact-info-column"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: EASE_APPLE }}
          >
            <div
              className="liquid-glass contact-lead-card"
              onPointerMove={updateGlassSpotlight}
            >
              <span className="glass-glint" aria-hidden="true" />
              <h3 className="contact-lead-title">Open to new conversations</h3>
              <p className="contact-lead-text">
                I&apos;m a 2025 B.Tech graduate from KL University eager to contribute
                to thoughtful software engineering teams and grow across Java, React,
                and modern web development.
              </p>
            </div>

            <div className="contact-channels">
              {/* Email Card */}
              <div
                className="liquid-glass channel-card"
                onPointerMove={updateGlassSpotlight}
              >
                <div className="channel-left">
                  <div className="channel-icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div className="channel-meta">
                    <span className="channel-label">Email</span>
                    <span className="channel-value">{CONTACT_EMAIL}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="channel-action"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass channel-card"
                onPointerMove={updateGlassSpotlight}
              >
                <div className="channel-left">
                  <div className="channel-icon" aria-hidden="true">
                    <GitHubIcon size={19} />
                  </div>
                  <div className="channel-meta">
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">github.com/Abdulkalam143</span>
                  </div>
                </div>
                <span className="channel-action" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>

              {/* LinkedIn Card */}
              {LINKEDIN_URL ? (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass channel-card"
                  onPointerMove={updateGlassSpotlight}
                >
                  <div className="channel-left">
                    <div className="channel-icon" aria-hidden="true">
                      <LinkedInIcon size={19} />
                    </div>
                    <div className="channel-meta">
                      <span className="channel-label">LinkedIn</span>
                      <span className="channel-value">Shaik Abdul Kalam</span>
                    </div>
                  </div>
                  <span className="channel-action" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  className="liquid-glass channel-card"
                  style={{ width: '100%', textAlign: 'left' }}
                  onPointerMove={updateGlassSpotlight}
                  onClick={() =>
                    onNotify?.('LinkedIn URL is a placeholder — update LINKEDIN_URL in Contact.jsx.')
                  }
                >
                  <div className="channel-left">
                    <div className="channel-icon" aria-hidden="true">
                      <LinkedInIcon size={19} />
                    </div>
                    <div className="channel-meta">
                      <span className="channel-label">LinkedIn (Placeholder)</span>
                      <span className="channel-value">Add your LinkedIn profile URL</span>
                    </div>
                  </div>
                  <span className="channel-action" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Column: Honest Client-Side Contact Form */}
          <motion.div
            className="liquid-glass contact-form-card"
            onPointerMove={updateGlassSpotlight}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.05, ease: EASE_APPLE }}
          >
            <span className="glass-glint" aria-hidden="true" />
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Ananya Rao"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@domain.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && (
                  <span className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Transparent status notice — never fakes sending */}
              <div
                className={`form-notice ${previewReady ? 'form-notice--success' : ''}`}
                role="status"
                aria-live="polite"
              >
                <Info size={17} aria-hidden="true" />
                <span>
                  {previewReady
                    ? 'Your message is validated locally. Because no email backend is configured yet, nothing was sent automatically — click "Open Email Draft" to launch your mail client.'
                    : 'UI preview mode: no backend email service is configured. Submitting validates your message and prepares a ready-to-send email draft.'}
                </span>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-glass btn-primary-glass">
                  <Send size={16} aria-hidden="true" />
                  <span>Prepare Message</span>
                </button>
                <a href={buildMailtoHref()} className="btn-glass btn-secondary-glass">
                  <Mail size={16} aria-hidden="true" />
                  <span>Open Email Draft</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

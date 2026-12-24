import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
  SiAppwrite,
  SiDjango,
  SiExpress,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import cartifyImg from './assets/cartify-app.png';
import planovaImg from './assets/planova-app.png';
import habitflowImg from './assets/habitflow-screenshot.png';
import avatarImg from './assets/yassen-avatar.jpg';

const EMAIL = 'engyassenibrahim@gmail.com';
const GITHUB_URL = 'https://github.com/Yassen717';
const LINKEDIN_URL = 'https://www.linkedin.com/in/yassen-ibrahim-993117363/';

const NAV_LINKS = [
  { id: 'projects', label: 'Work', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'skills', label: 'Stack', number: '03' },
  { id: 'contact', label: 'Contact', number: '04' },
];

const PROJECTS = [
  {
    number: '01',
    title: 'Cartify',
    category: 'E-commerce platform',
    image: cartifyImg,
    imageAlt: 'Cartify online store landing page with product categories and editorial hero',
    urlLabel: 'cartify-gold.vercel.app',
    website: 'https://cartify-gold.vercel.app/',
    github: 'https://github.com/Yassen717/Cartify',
    description:
      'A full-stack storefront built around fast product discovery and a complete admin workflow — from cart and wishlist to orders and inventory management.',
    highlights: [
      'JWT authentication and role-based admin dashboard',
      'Redis-backed caching and filtered real-time search',
      'Cart, wishlist, checkout, and order management',
    ],
    tech: ['React 19', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Redis'],
    matClass: 'mat-stone',
  },
  {
    number: '02',
    title: 'Planova',
    category: 'Project management',
    image: planovaImg,
    imageAlt: 'Planova project management application landing page',
    urlLabel: 'planova-p.vercel.app',
    website: 'https://planova-p.vercel.app/',
    github: 'https://github.com/Yassen717/planova',
    description:
      'A collaborative workspace for teams to organize projects, move work across Kanban boards, and keep track of progress without the clutter.',
    highlights: [
      'Real-time collaboration and team management',
      'Kanban boards with focused task tracking',
      'Project analytics and progress dashboards',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL'],
    matClass: 'mat-lilac',
    reverse: true,
  },
  {
    number: '03',
    title: 'HabitFlow',
    category: 'Habit tracking app',
    image: habitflowImg,
    imageAlt: 'HabitFlow sign-in screen with dark editorial branding panel',
    urlLabel: 'habitflow-three.vercel.app',
    website: 'https://habitflow-three.vercel.app/',
    github: 'https://github.com/Yassen717/HabitFlow',
    description:
      'A gamified habit tracker that turns daily consistency into visible momentum, combining streak logic and achievement badges with clear analytics.',
    highlights: [
      'Streak calculation and achievement badge system',
      'Interactive progress charts and analytics',
      'Fluid transitions powered by Framer Motion',
    ],
    tech: ['React 19', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Framer Motion'],
    matClass: 'mat-navy',
  },
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Frontend engineering',
    description: 'Responsive interfaces, clean component architecture, and interfaces that feel considered on every screen size.',
    tools: 'React · Next.js · TypeScript · Tailwind CSS · React Native',
  },
  {
    number: '02',
    title: 'Backend & APIs',
    description: 'REST APIs, authentication, caching, and server-side logic written to stay readable as the product grows.',
    tools: 'Node.js · Express.js · Python · Django',
  },
  {
    number: '03',
    title: 'Data & delivery',
    description: 'Structured database schemas, reliable data access, and smooth deployments from local development to production.',
    tools: 'PostgreSQL · Prisma · Redis · Appwrite · Vercel',
  },
];

const TECH_STACK = [
  { name: 'React', tag: 'UI library', Icon: SiReact },
  { name: 'Next.js', tag: 'Full-stack framework', Icon: SiNextdotjs },
  { name: 'TypeScript', tag: 'Language', Icon: SiTypescript },
  { name: 'JavaScript', tag: 'Language', Icon: SiJavascript },
  { name: 'Tailwind CSS', tag: 'Styling', Icon: SiTailwindcss },
  { name: 'React Native', tag: 'Mobile', Icon: SiReact },
  { name: 'Node.js', tag: 'Runtime', Icon: SiNodedotjs },
  { name: 'Express.js', tag: 'Backend framework', Icon: SiExpress },
  { name: 'Python', tag: 'Language', Icon: SiPython },
  { name: 'Django', tag: 'Backend framework', Icon: SiDjango },
  { name: 'Prisma', tag: 'ORM', Icon: SiPrisma },
  { name: 'PostgreSQL', tag: 'Database', Icon: SiPostgresql },
  { name: 'Redis', tag: 'Caching', Icon: SiRedis },
  { name: 'Appwrite', tag: 'Backend services', Icon: SiAppwrite },
  { name: 'Git', tag: 'Version control', Icon: SiGit },
  { name: 'Vercel', tag: 'Deployment', Icon: SiVercel },
];

function ArrowUpRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

ArrowUpRight.propTypes = { size: PropTypes.number };

function ArrowDown({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
}

ArrowDown.propTypes = { size: PropTypes.number };

function Asterisk({ className = '' }) {
  return (
    <svg className={className} width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 3v34M3 20h34M7.98 7.98l24.04 24.04M32.02 7.98L7.98 32.02" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" />
    </svg>
  );
}

Asterisk.propTypes = { className: PropTypes.string };

function formatTripoliTime(date) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Tripoli',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formOpened, setFormOpened] = useState(false);
  const [localTime, setLocalTime] = useState(() => formatTripoliTime(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(formatTripoliTime(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 700);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -50px 0px', threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const copyEmail = async () => {
    let succeeded = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      succeeded = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (succeeded) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name');
    const senderEmail = data.get('email');
    const subject = data.get('subject');
    const message = data.get('message');
    const body = `Hi Yassen,\n\n${message}\n\nBest regards,\n${name}\n${senderEmail}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormOpened(true);
  };

  return (
    <div className="site-shell">
      <a href="#projects" className="skip-link">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand" aria-label="Yassen Ibrahim — home" onClick={() => setMenuOpen(false)}>
            <span className="brand-box">YI</span>
            <span className="brand-name">
              Yassen Ibrahim
              <span className="brand-sub">Full-stack developer</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'active' : ''}>
                <span className="nav-num">{link.number}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="/Yassen-Ibrahim-Resume.pdf" download className="resume-link">
              Résumé <ArrowDown size={14} />
            </a>
            <a href="#contact" className="btn btn-accent btn-small">
              Let’s talk <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
                <span>{link.number}</span>
                {link.label}
                <ArrowUpRight size={22} />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${EMAIL}`}>Email ↗</a>
          </div>
      </div>

      <main>
        <section id="home" className="hero">
          <div className="hero-lines" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-meta mono">
              <span>PORTFOLIO — 2026</span>
              <span className="hero-time">LOCAL TIME (LIBYA) — {localTime}</span>
            </div>

            <div className="hero-grid">
              <div className="hero-copy">
                <div className="status-tag mono hero-enter" style={{ animationDelay: '0.05s' }}>
                  <span className="status-square" />
                  Available for freelance & full-time work
                </div>

                <h1 className="hero-title hero-enter" style={{ animationDelay: '0.12s' }}>
                  Sharp interfaces.
                  <span className="serif-line">Solid systems<span className="accent-dot">.</span></span>
                </h1>

                <p className="hero-lead hero-enter" style={{ animationDelay: '0.2s' }}>
                  I’m <strong>Yassen Ibrahim</strong>, a full-stack developer based in Libya. I build fast, maintainable web applications — from React and Next.js frontends to Node.js and Django backends.
                </p>

                <div className="hero-ctas hero-enter" style={{ animationDelay: '0.28s' }}>
                  <a href="#projects" className="btn btn-dark">
                    See selected work <ArrowDown size={17} />
                  </a>
                  <a href="/Yassen-Ibrahim-Resume.pdf" download className="btn btn-outline">
                    Download résumé <ArrowUpRight size={16} />
                  </a>
                </div>

                <div className="hero-socials mono hero-enter" style={{ animationDelay: '0.34s' }}>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
                  <a href={`mailto:${EMAIL}`}>Email <ArrowUpRight size={13} /></a>
                </div>
              </div>

              <aside className="profile-card hero-enter" aria-label="Profile summary" style={{ animationDelay: '0.22s' }}>
                <div className="profile-top mono">
                  <span>FIG. 01 — THE DEVELOPER</span>
                  <span>LY / UTC+2</span>
                </div>
                <div className="profile-image-wrap">
                  <img src={avatarImg} alt="Yassen Ibrahim's avatar" className="profile-image" />
                  <span className="corner corner-tl" aria-hidden="true" />
                  <span className="corner corner-br" aria-hidden="true" />
                  <div className="profile-stamp" aria-hidden="true">
                    <span>YI.</span>
                    <small>LIBYA</small>
                  </div>
                </div>
                <dl className="profile-specs">
                  <div>
                    <dt className="mono">Base</dt>
                    <dd>Libya · Remote</dd>
                  </div>
                  <div>
                    <dt className="mono">Focus</dt>
                    <dd>Web applications</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>

          <div className="ticker-band" aria-label="Core technologies">
            <div className="container ticker-inner mono">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'Django', 'PostgreSQL'].map((item) => (
                <span key={item}>{item}<i aria-hidden="true">+</i></span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow mono"><span>01</span> Selected work</p>
                <h2>Built <em>end to end.</em></h2>
              </div>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link mono">
                All repositories <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="project-list">
              {PROJECTS.map((project) => (
                <article key={project.title} className={`project-row reveal ${project.reverse ? 'is-reverse' : ''}`}>
                  <div className="project-visual">
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`browser-frame ${project.matClass}`}
                      aria-label={`Open ${project.title} live website`}
                    >
                      <div className="browser-bar">
                        <div className="browser-dots" aria-hidden="true"><span /><span /><span /></div>
                        <span className="browser-url mono">{project.urlLabel}</span>
                        <span className="browser-open mono">OPEN <ArrowUpRight size={12} /></span>
                      </div>
                      <div className="browser-mat">
                        <img src={project.image} alt={project.imageAlt} loading="lazy" />
                      </div>
                    </a>
                  </div>

                  <div className="project-info">
                    <p className="project-index mono">{project.number} / {project.category}</p>
                    <h3>
                      <a href={project.website} target="_blank" rel="noopener noreferrer">
                        {project.title} <ArrowUpRight className="title-arrow" size={30} />
                      </a>
                    </h3>
                    <p className="project-desc">{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="tech-tags mono">
                      {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                    <div className="project-links">
                      <a href={project.website} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-small">
                        Live demo <ArrowUpRight size={15} />
                      </a>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-small">
                        Source code <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-grid">
            <div className="about-heading reveal">
              <p className="eyebrow mono eyebrow-light"><span>02</span> About me</p>
              <h2>Full stack,<br /><em>full picture.</em></h2>
              <Asterisk className="about-star" />
            </div>

            <div className="about-content reveal">
              <p className="about-lead">
                I’m a Computer Science student at Surman College who enjoys turning ideas into software that works cleanly in the real world.
              </p>
              <p className="about-body">
                My work spans both sides of the stack: crafting responsive interfaces in React and Next.js, and designing APIs, data models, and server logic with Node.js, Express, and Django. I care about readable architecture, thoughtful defaults, and the small interface details people actually notice.
              </p>

              <dl className="about-facts">
                <div>
                  <dt className="mono">Education</dt>
                  <dd>Computer Science · Surman College</dd>
                </div>
                <div>
                  <dt className="mono">Location</dt>
                  <dd>Libya — available remotely worldwide</dd>
                </div>
                <div>
                  <dt className="mono">Availability</dt>
                  <dd>Open to freelance & full-time roles</dd>
                </div>
                <div>
                  <dt className="mono">Approach</dt>
                  <dd>Clean code, practical solutions, polished UI</dd>
                </div>
              </dl>

              <div className="about-actions">
                <a href="/Yassen-Ibrahim-Resume.pdf" download className="btn btn-accent">
                  Download résumé <ArrowUpRight size={16} />
                </a>
                <a href={`mailto:${EMAIL}`} className="btn btn-ghost-light">
                  Email me directly
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section stack-section">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow mono"><span>03</span> Stack & capabilities</p>
                <h2>Tools I <em>reach for.</em></h2>
              </div>
              <p className="section-note">Practical technologies chosen for the job, not just for the trend.</p>
            </div>

            <div className="capability-list reveal">
              {CAPABILITIES.map((cap) => (
                <div className="capability-row" key={cap.title}>
                  <span className="cap-num mono">{cap.number}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                  <span className="cap-tools mono">{cap.tools}</span>
                </div>
              ))}
            </div>

            <div className="tech-grid reveal">
              {TECH_STACK.map(({ name, tag, Icon }) => (
                <div className="tech-cell" key={name}>
                  <Icon size={26} />
                  <div>
                    <strong>{name}</strong>
                    <span className="mono">{tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow mono eyebrow-ink"><span>04</span> Get in touch</p>
              <h2>Have an idea worth <em>shipping?</em></h2>
              <p className="contact-lead">
                Whether you need a full product built, an extra pair of hands on your team, or just want to talk code — my inbox is open.
              </p>

              <div className="direct-email-block">
                <span className="mono">DIRECT EMAIL</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" onClick={copyEmail} className="copy-btn mono">
                  {copied ? 'COPIED ✓' : 'COPY ADDRESS'}
                </button>
              </div>

              <div className="contact-socials mono">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
              </div>
            </div>

            <div className="contact-form-card reveal">
              <div className="form-card-head mono">
                <span>START A CONVERSATION</span>
                <span>↘</span>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="field-row">
                  <label>
                    <span className="mono">Your name</span>
                    <input type="text" name="name" required placeholder="Jane Doe" autoComplete="name" />
                  </label>
                  <label>
                    <span className="mono">Your email</span>
                    <input type="email" name="email" required placeholder="jane@company.com" autoComplete="email" />
                  </label>
                </div>
                <label>
                  <span className="mono">Subject</span>
                  <input type="text" name="subject" required placeholder="Project collaboration" />
                </label>
                <label>
                  <span className="mono">Message</span>
                  <textarea name="message" rows={5} required placeholder="Tell me a little about what you're building..." />
                </label>
                <button type="submit" className="btn btn-dark form-submit">
                  Compose message <ArrowUpRight size={17} />
                </button>
                <p className="form-note mono" aria-live="polite">
                  {formOpened
                    ? 'Draft opened in your email app — review and press send.'
                    : 'Opens a pre-filled draft in your email app.'}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a href="#home" className="footer-brand">
              <span className="brand-box">YI</span>
              Yassen Ibrahim
            </a>
            <nav className="footer-nav mono" aria-label="Footer navigation">
              {NAV_LINKS.map((link) => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
            </nav>
          </div>
          <div className="footer-bottom mono">
            <span>© {new Date().getFullYear()} YASSEN IBRAHIM — LIBYA</span>
            <span>DESIGNED & BUILT WITH INTENT</span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        aria-label="Scroll back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUpRight size={20} className="back-arrow" />
      </button>
    </div>
  );
}

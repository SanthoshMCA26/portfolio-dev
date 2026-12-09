import { useEffect, useRef, useState } from 'react';
import portrait from '../images/santhosh.jpg';
import pricingDashboard from '../images/dashboard1.png';
import restaurantDashboard from '../images/dashboard.png';
import libraryProject from '../images/digital_library_management.png';
import eyeProject from '../images/eye_ball_moment.png';
import randomBallsProject from '../images/random_ball_moment.png';
import pacmanProject from '../images/pacman_moves.png';
import hanoiProject from '../images/hanoi_tower.png';

const navigation = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const skills = [
  { name: 'React.js', category: 'Frontend', accent: 'teal', value: 80 },
  { name: 'JavaScript', category: 'Programming', accent: 'amber', value: 80 },
  { name: 'HTML', category: 'Frontend', accent: 'coral', value: 90 },
  { name: 'CSS', category: 'Frontend', accent: 'violet', value: 85 },
  { name: 'Node.js', category: 'Backend', accent: 'teal', value: 70 },
  { name: 'MongoDB', category: 'Database', accent: 'amber', value: 70 },
];

const additionalSkills = [
  'Bootstrap',
  'Git & GitHub',
  'Responsive Design',
  'REST APIs',
  'SQL',
];

function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element);
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isInView];
}

function useCountUp(target, shouldStart, delay = 0, duration = 1700) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return undefined;
    }

    let animationFrame;
    const timeout = window.setTimeout(() => {
      let startTime;
      const animate = (timestamp) => {
        if (startTime === undefined) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // Ease out so the count settles smoothly at its target.
        const easedProgress = 1 - (1 - progress) ** 3;
        setCount(Math.round(target * easedProgress));

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      animationFrame = window.requestAnimationFrame(animate);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
    };
  }, [delay, duration, shouldStart, target]);

  return count;
}

const journey = [
  {
    date: 'May – Aug 2026',
    kind: 'Experience',
    title: 'Operations Support Engineer',
    organization: 'VVDN Technology · Chennai, Tamil Nadu',
    description:
      'Supported operational workflows and contributed to faster incident resolution through clear analysis and collaboration.',
    accent: 'coral',
  },
  {
    date: '2026 – 2028',
    kind: 'Education',
    title: 'Master of Computer Applications',
    organization: 'RVS College of Arts & Science · Computer Science',
    description:
      'Building on a computer science background with postgraduate study in software and applied computing.',
    accent: 'teal',
  },
  {
    date: '2023 – 2026',
    kind: 'Education',
    title: 'B.Sc. Electronics',
    organization: 'PSG College of Arts & Science',
    description:
      'Studied electronics, embedded systems, and the foundations behind data-driven technology.',
    accent: 'violet',
  },
];

const projects = [
  {
    title: 'E-commerce Pricing Strategy',
    description:
      'An interactive report exploring e-commerce pricing strategy and key pricing insights.',
    image: pricingDashboard,
    alt: 'Power BI dashboard for an e-commerce pricing analysis',
    tags: ['Power BI', 'Pricing Analytics'],
    accent: 'teal',
    demo: 'https://app.powerbi.com/view?r=eyJrIjoiYzhhMDFhMGQtNTIzYS00ZWExLThmMjctZjc3M2U0YTcwYzVhIiwidCI6ImIwMDAzYmYyLTAwMWYtNDU0OC1iMTY5LWUwNjhjMTE4MTM1MSJ9',
    source: 'https://github.com/SanthoshMCA26/E-commerce-Pricing-Strategy/tree/main',
  },
  {
    title: 'Bangalore Restaurant Market Report',
    description:
      'An analysis of 12.4K restaurants covering ratings, pricing, cuisines, and online-ordering trends.',
    image: restaurantDashboard,
    alt: 'Power BI dashboard analyzing Bangalore restaurants',
    tags: ['Power BI', 'DAX', 'Power Query'],
    accent: 'amber',
    demo: 'https://app.powerbi.com/view?r=eyJrIjoiNWE4MWI5MjQtNjEzOS00ZmZjLTk1ODEtMTZmNzhhM2MxZTJjIiwidCI6ImIwMDAzYmYyLTAwMWYtNDU0OC1iMTY5LWUwNjhjMTE4MTM1MSJ9',
    source: 'https://github.com/SanthoshMCA26/bangalore-restaurant-dashboard',
  },
  {
    title: 'Digital Library Management',
    description:
      'A responsive web app for organizing digital resources such as e-books, journals, and research papers.',
    image: libraryProject,
    alt: 'Digital library management project preview',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'violet',
    demo: 'https://dlms.genzdev.online/',
    source: 'https://github.com/SanthoshMCA26/Digital_llibary_management',
  },
  {
    title: 'Eye Ball Moment',
    description:
      'A playful browser experiment that moves a pair of eyes to follow the cursor.',
    image: eyeProject,
    alt: 'Eye Ball Moment interactive project preview',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'coral',
    demo: 'https://santhoshmca26.github.io/Eye_Ball_Moment/',
    source: 'https://github.com/SanthoshMCA26/Eye_Ball_Moment',
  },
  {
    title: 'Random Ball Moment',
    description:
      'A small visual experiment exploring unpredictable movement and animation in the browser.',
    image: randomBallsProject,
    alt: 'Random Ball Moment project preview',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'teal',
    demo: 'https://santhoshmca26.github.io/Random-Ball-Moment/',
    source: 'https://github.com/SanthoshMCA26/Random-Ball-Moment',
  },
  {
    title: 'PacMan Moves',
    description:
      'A simple animation that brings a classic arcade character to life with a repeating movement cycle.',
    image: pacmanProject,
    alt: 'PacMan Moves animation preview',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'amber',
    demo: 'https://santhoshmca26.github.io/PacMan_Moves/',
    source: 'https://github.com/SanthoshMCA26/PacMan_Moves',
  },
  {
    title: 'Tower of Hanoi',
    description:
      'A browser version of the classic puzzle, focused on its rules and step-by-step disk movement.',
    image: hanoiProject,
    alt: 'Tower of Hanoi project preview',
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'violet',
    demo: 'https://santhoshmca26.github.io/Hanoi-tower/',
    source: 'https://github.com/SanthoshMCA26/Hanoi-tower',
  },
];

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    download: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M5 19h14" /></>,
    external: <><path d="M14 4h6v6m0-6-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.4 13.4 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.1V22" /></>,
    linkedin: <><path d="M4 9v11M4 4v.01M9 20v-6a4 4 0 0 1 8 0v6m0 0v-6a4 4 0 0 1 8 0v6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.1 10a16 16 0 0 0 6 6l1.6-1.9a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.6 1.9z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-5 3 2 5-7" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.sparkle}
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    );

    navigation.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <nav className="nav-shell mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8" aria-label="Main navigation">
        <a className="brand" href="#hero" aria-label="Santhosh M home">
          SM<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map(({ label, href }) => (
            <a
              key={href}
              className={activeSection === href.slice(1) ? 'nav-link active' : 'nav-link'}
              href={href}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
              onClick={() => {
                setActiveSection(href.slice(1));
                setMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <Icon name={icon} />
    </a>
  );
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="section-heading reveal">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title} <span>{highlight}</span></h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Hero() {
  const roles = ['Software Developer', 'Full-Stack Developer', 'Web Developer'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-32 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-36">
        <div className="hero-copy reveal">
          <div className="hero-kicker">
            <span className="status-dot" />
            Software developer. Curious by design.
          </div>
          <h1>Hi, I’m <span>Santhosh M</span></h1>
          <p className="hero-role" aria-label="Software Developer">
            <span className="role-word" key={roles[roleIndex]}>{roles[roleIndex]}</span>
            <span className="role-caret" aria-hidden="true" />
          </p>
          <p className="hero-description">
            I build responsive web experiences and practical applications with modern
            JavaScript tools. I enjoy turning ideas into clear, useful software.
          </p>

          <div className="hero-stats">
            <div><strong>30%</strong><span>Engagement lift</span></div>
            <div><strong>25%</strong><span>Faster resolution</span></div>
            <div><strong>4</strong><span>Certifications</span></div>
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <Icon name="arrow" size={18} />
            </a>
            <a
              className="button button-outline"
              href="https://drive.google.com/file/d/1GZAOPc47_vmZ4SPbWQ9FwGS1z_adj7tq/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
            >
              Download resume <Icon name="download" size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <SocialLink href="https://github.com/SanthoshMCA26" label="GitHub" icon="github" />
            <SocialLink href="https://linkedin.com/in/santhosh-m-967093293" label="LinkedIn" icon="linkedin" />
            <a className="social-link" href="mailto:santhoshrvs26@gmail.com" aria-label="Email Santhosh">
              <Icon name="mail" />
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="portrait-halo" />
          <div className="portrait-frame">
            <img src={portrait} alt="Portrait of Santhosh M" />
          </div>
          <div className="floating-tag tag-data"><Icon name="sparkle" size={16} /> Building for the web</div>
          <div className="floating-tag tag-python"><span className="tag-mark">R</span> React.js</div>
          <div className="floating-tag tag-powerbi"><span className="tag-mark">N</span> Node.js</div>
          <div className="availability-pill"><span className="status-dot" /> Open to opportunities</div>
          <div className="visual-caption">
            <Icon name="sparkle" size={16} />
            Building useful software
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section section-about">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="about-portrait reveal">
          <div className="about-image-wrap">
            <img src={portrait} alt="Santhosh M" loading="lazy" />
          </div>
          <div className="about-image-note">
            <span className="status-dot" />
            Curious by nature, builder by habit
          </div>
          <div className="about-image-decoration" aria-hidden="true">SM</div>
        </div>

        <div className="about-copy reveal">
          <SectionHeading
            eyebrow="A little about me"
            title="Building ideas into"
            highlight="useful software."
          />
          <p>
            I’m Santhosh, a software developer interested in building responsive, user-friendly
            web applications. I work with JavaScript, React, HTML, and CSS to create clear,
            engaging interfaces.
          </p>
          <p>
            I’m also growing my full-stack skills with Node.js and MongoDB, and enjoy learning
            how each part of an application works together. My background in electronics and
            computer applications helps me approach problems with curiosity and care.
          </p>
          <div className="about-highlights">
            <div className="highlight-card">
              <span className="highlight-icon"><Icon name="chart" /></span>
              <div><strong>User focused</strong><span>Clear, responsive experiences</span></div>
            </div>
            <div className="highlight-card">
              <span className="highlight-icon"><Icon name="sparkle" /></span>
              <div><strong>Always learning</strong><span>Growing across the software stack</span></div>
            </div>
          </div>
          <a className="text-link" href="#contact">Let’s connect <Icon name="arrow" size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="section section-journey">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Where I’ve been"
          title="Experience &"
          highlight="education"
          description="A few milestones that shaped the way I approach technology and problem-solving."
        />
        <div className="journey-list">
          {journey.map((item, index) => (
            <article className={`journey-item reveal accent-${item.accent}`} key={item.title}>
              <div className="journey-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="journey-card">
                <div className="journey-meta">
                  <span className="journey-date">{item.date}</span>
                  <span className="journey-kind">{item.kind}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="journey-org">{item.organization}</p>
                <p className="journey-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index, shouldStart }) {
  const count = useCountUp(skill.value, shouldStart, index * 120);

  return (
    <article className={`skill-card accent-${skill.accent} reveal`}>
      <div className="skill-topline">
        <span className="skill-category">{skill.category}</span>
      </div>
      <div className="skill-value-row">
        <h3>{skill.name}</h3>
        <span className="skill-percentage">{count}%</span>
      </div>
      <div
        className="skill-meter"
        role="meter"
        aria-label={`${skill.name} proficiency`}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={count}
      >
        <span style={{ '--skill-progress': count / 100 }} />
      </div>
    </article>
  );
}

function Skills() {
  const [skillsRef, skillsInView] = useInView(0.3);

  return (
    <section id="skills" className="section section-skills" ref={skillsRef}>
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Tools in my toolkit"
          title="Skills &"
          highlight="technologies"
          description="The technologies I use to build responsive web applications and explore full-stack development."
        />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              shouldStart={skillsInView}
            />
          ))}
        </div>
        <div className="toolkit-panel reveal">
          <div>
            <p className="eyebrow">Also exploring</p>
            <h3>Tools for building and shipping.</h3>
          </div>
          <div className="tool-tags">
            {additionalSkills.map((skill) => <span className="tool-tag" key={skill}>{skill}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section section-projects">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that"
          highlight="make an impact"
          description="A selection of data stories, dashboards, and small web experiments."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card accent-${project.accent} reveal`} key={project.title}>
              <div className="project-image-wrap">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="project-image-glow" aria-hidden="true" />
              </div>
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live project <Icon name="external" size={16} />
                  </a>
                  <a href={project.source} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}>
                    <Icon name="github" size={17} /> Source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!endpoint || endpoint.includes('your-form-id')) {
      setStatus({
        type: 'error',
        message: 'The contact form is not connected yet. Email me directly at',
      });
      return;
    }

    setSending(true);
    setStatus({ type: '', message: '' });
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        const detail = result?.errors?.map((error) => error.message).join(' ');
        throw new Error(detail || `Formspree returned ${response.status}.`);
      }

      form.reset();
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Your message could not be sent. Please try again.',
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section section-contact">
      <div className="contact-orb" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Have a question or opportunity?"
          title="Let’s make"
          highlight="something useful."
          description="I’m open to conversations, collaborations, and new opportunities."
        />
        <div className="contact-grid">
          <div className="contact-details reveal">
            <a className="contact-item" href="mailto:santhoshrvs26@gmail.com">
              <span className="contact-icon"><Icon name="mail" /></span>
              <span><small>Email me</small><strong>santhoshrvs26@gmail.com</strong></span>
              <Icon name="arrow" size={17} />
            </a>
            <a className="contact-item" href="tel:+919344678380">
              <span className="contact-icon"><Icon name="phone" /></span>
              <span><small>Call me</small><strong>+91 93446 78380</strong></span>
              <Icon name="arrow" size={17} />
            </a>
            <div className="contact-item">
              <span className="contact-icon"><Icon name="pin" /></span>
              <span><small>Based in</small><strong>Coimbatore, India · Open to remote</strong></span>
            </div>
            <div className="contact-socials">
              <SocialLink href="https://github.com/SanthoshMCA26" label="GitHub" icon="github" />
              <SocialLink href="https://linkedin.com/in/santhosh-m-967093293" label="LinkedIn" icon="linkedin" />
              <a className="social-link" href="https://wa.me/919344678380" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <Icon name="phone" />
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div><span className="eyebrow">Send a note</span><h3>I’d love to hear from you.</h3></div>
              <span className="form-heading-icon"><Icon name="send" /></span>
            </div>
            <label>
              <span>Your name</span>
              <input name="name" type="text" autoComplete="name" placeholder="Jane Smith" required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="4" placeholder="Tell me a little about what you have in mind..." required />
            </label>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.message}
              {status.type === 'error' && !endpoint && (
                <> <a href="mailto:santhoshrvs26@gmail.com">santhoshrvs26@gmail.com</a>.</>
              )}
            </p>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'} <Icon name="send" size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center md:flex-row md:px-8 md:text-left">
        <a className="brand footer-brand" href="#hero">SM<span>.</span></a>
        <p>Santhosh M · Coimbatore, India</p>
        <p>© {new Date().getFullYear()} Santhosh M. Built with care.</p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

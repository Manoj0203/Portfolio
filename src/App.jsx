import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiArrowUpRight, FiSend,
} from 'react-icons/fi';
import profile from './assets/profile2.jpeg';
import './App.css';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const STACK_WORDS = [
  'React Native', 'Flutter', 'Firebase', 'Node.js', 'Cloudflare R2', 'Git',
];

function TypingLine() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = STACK_WORDS[wordIndex];
    const speed = deleting ? 35 : 70;
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1100);
        }
      } else if (text.length > 0) {
        setText(current.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % STACK_WORDS.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  return (
    <div className="typing-line">
      <span className="typing-prompt">$ build --with</span>
      <span className="typing-word">{text}</span>
      <span className="typing-cursor" aria-hidden="true">▌</span>
    </div>
  );
}

const EXPERIENCE = [
  {
    role: 'App Development Team Member',
    org: 'ACE — Association of Computing Engineers, SASTRA',
    period: 'Aug 2025 — Present',
    points: [
      'Build and maintain mobile app features as part of a collaborative student technical team, applying agile practices and version control.',
      'Conducted App Forge (React Native workshop), GreenCode (Java mobile workshop) and Agile Arena, a mobile development hackathon.',
    ],
  },
  {
    role: 'Mobile App Development Intern',
    org: 'Zero2Site',
    period: 'May 2025 — June 2025',
    points: [
      'Collaborated with cross-functional teammates to ship features and resolve bugs in a production mobile application.',
      'Used Git/GitHub across a multi-developer codebase, including branching, pull requests and code review.',
      'Strengthened debugging skills by resolving real-world production issues.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'UniFy',
    tag: 'Production · 4.8k+ users',
    desc: 'An all-in-one student platform — calendar events, community talks, an internals tracker, a Previous Year Questions bot, and a Know Your Professors directory. Built as end-to-end developer.',
    stack: ['Flutter', 'Firebase', 'Cloudinary', 'Node.js'],
  },
  {
    name: 'Research Nexus AI',
    tag: '2026 · RAG',
    desc: 'An AI research assistant that lets users upload papers and ask natural-language questions, grounded by a retrieval-augmented generation pipeline over the source material.',
    stack: ['React Native', 'Cloudflare R2', 'Firebase', 'RAG'],
  },
  {
    name: 'Memo',
    tag: 'Production · 1.16k+ installs',
    desc: 'A note-taking app with offline-first local storage and optional multi-user collaboration on shared notes via network sync.',
    stack: ['React Native', 'AsyncStorage', 'Firebase'],
  },
  {
    name: 'TripZen',
    tag: 'In Testing',
    desc: 'An app that simplifies bill splitting by allowing users to divide the amount based on each individual’s share, either 1x or 0.25x. or 0.5 or 0.75 ',
    stack: ['React Native', 'Firebase', 'AsyncStorage'],
  },
  {
    name: 'Connect',
    tag: 'Production',
    desc: 'A social networking app for posts, discussions and media uploads, built around real-time interaction between users.',
    stack: ['React Native', 'Firebase', 'Cloudinary'],
  },
];

const SKILLS = [
  { group: 'Mobile', items: ['React Native', 'Flutter', 'Android Studio'] },
  { group: 'AI / ML', items: ['RAG', 'LSTM', 'Variational Autoencoders', 'LLM', 'Data Processing', 'Agentic AI'] },
  { group: 'Databases', items: ['Firebase Firestore', 'MongoDB', 'MySQL', 'Oracle SQL', 'Firebase RealTime Database'] },
  { group: 'Cloud & Storage', items: ['Cloudflare R2', 'Cloudinary', 'Firebase Functions'] },
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'C++', 'Dart'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'OpenCTI'] },
];

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && <h2 className="section-title">{title}</h2>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`nav ${navSolid ? 'nav--solid' : ''}`}>
        <div className="container nav__inner">
          <a href="#top" className="nav__logo">Mano</a>
          <ul className="nav__links">
            {NAV_LINKS.map((l) => (
              <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
          <a href="#contact" className="nav__cta">Let's talk</a>
        </div>
      </nav>

      <header id="top" className="hero" ref={heroRef}>
        <div className="container hero__inner">
          <motion.div
            className="hero__text"
            style={{ y: heroTextY }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Mobile App Developer · Madurai, India</p>
            <h1 className="hero__name">Manoj N</h1>
            <p className="hero__role">
              I build production mobile apps end-to-end — from Firebase-backed
              backends to AI-grounded features people actually rely on.
            </p>
            <TypingLine />
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                View projects <FiArrowUpRight />
              </a>
              <a className="btn btn--ghost" href="#contact">Get in touch</a>
            </div>
            <div className="hero__meta">
              <a href="https://github.com/Manoj0203" target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
              <a href="https://www.linkedin.com/in/manoj-navaneethakrishnan-229576327/" target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
              <a href="mailto:nmanoj0212@gmail.com"><FiMail /> nmanoj0212@gmail.com</a>
            </div>
          </motion.div>

          <motion.div
            className="hero__portrait"
            style={{ y: heroImgY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="portrait-frame">
              <img src={profile} alt="Portrait of Manoj N" />
            </div>
            <div className="portrait-tag">
              <span className="pulse" /> B.Tech ICT · SASTRA, 2028
            </div>
          </motion.div>
        </div>
      </header>

      <Section id="about" eyebrow="About" title="Shipping mobile products, not just prototypes">
        <div className="about-grid">
          <motion.p
            className="about-lead"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            I'm an Information &amp; Communication Technology student at SASTRA,
            currently deep in mobile development, applied AI, and cloud
            infrastructure. Most of what I build starts as a real problem on
            campus — a bot to find past exam papers, a way to navigate a new
            hostel, notes that sync without friction — and ends up in
            production, used by thousands of students.
          </motion.p>
          <motion.div
            className="about-facts"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="fact"><span>4,800+</span>active users on UniFy</div>
            <div className="fact"><span>1,160+</span>installs on Memo</div>
            <div className="fact"><span>7.49</span>CGPA · ICT, SASTRA</div>
            <div className="fact"><span>2026</span>SIH college-round qualifier, Team Lead</div>
            
          </motion.div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="A running commit log">
        <div className="timeline">
          {EXPERIENCE.map((job, i) => (
            <motion.div
              className="timeline__item"
              key={job.role}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="timeline__marker">
                <span className="timeline__dot" />
                {i !== EXPERIENCE.length - 1 && <span className="timeline__line" />}
              </div>
              <div className="timeline__content">
                <div className="timeline__head">
                  <h3>{job.role}</h3>
                  <span className="timeline__period">{job.period}</span>
                </div>
                <p className="timeline__org">{job.org}</p>
                <ul>
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Built end to end, in production">
        <div className="project-grid">
          {PROJECTS.map((p, i) => (
            <motion.article
              className="project-card"
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="project-card__head">
                <h3>{p.name}</h3>
                <span className="project-card__tag">{p.tag}</span>
              </div>
              <p>{p.desc}</p>
              <div className="project-card__stack">
                {p.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="The toolbox">
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <motion.div
              className="skill-group"
              key={s.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <h4>{s.group}</h4>
              <div className="skill-group__tags">
                {s.items.map((it) => <span key={it}>{it}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's build something together">
        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <p>
              Open to internships, freelance mobile work, and collaborations
              on AI-powered products. Reach out directly, or send a note
              through the form.
            </p>
            <ul className="contact-list">
              <li><FiMail /> <a href="mailto:nmanoj0212@gmail.com">nmanoj0212@gmail.com</a></li>
              {/* <li><FiPhone /> <a href="tel:+918438582007">+91 84385 82007</a></li> */}
              <li><FiMapPin /> Madurai, Tamil Nadu, India</li>
              <li><FiGithub /> <a href="https://github.com/Manoj0203" target="_blank" rel="noreferrer">GitHub profile</a></li>
              <li><FiLinkedin /> <a href="https://www.linkedin.com/in/manoj-navaneethakrishnan-229576327/" target="_blank" rel="noreferrer">LinkedIn profile</a></li>
            </ul>
          </motion.div>
          <ContactForm />
        </div>
      </Section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} Manoj N</span>
          <span>Designed &amp; built with React</span>
        </div>
      </footer>
    </>
  );
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name || 'a visitor'}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=nmanoj0212@gmail.com&su=${subject}&body=${body}`, '_blank');

    setValues({ name: '', email: '', message: '' })
  };


  return (
    <motion.form
      className="contact-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <label>
        Name
        <input name="name" type="text" required value={values.name} onChange={handleChange} placeholder="Your name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required value={values.email} onChange={handleChange} placeholder="you@email.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows="4" required value={values.message} onChange={handleChange} placeholder="What are you building?" />
      </label>
      <button className="btn btn--primary" type="submit">
        Send message <FiSend />
      </button>
      <p className="contact-form__note">Opens your email client, addressed to nmanoj0212@gmail.com.</p>
    </motion.form>
  );
}

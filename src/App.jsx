import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const PROJECTS = [
  {
    id: 1,
    category: 'Full-Stack Web App',
    title: 'CampusSphere',
    subtitle: 'Student Life Platform',
    description:
      'A comprehensive full-stack web application for managing student activities — expense tracking, note sharing, lost & found, and deadline management. Built with strong UI/UX focus and Firebase authentication.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/CampusSphere-app',
      demo: 'https://drive.google.com/file/d/1kjGAGg2q8G1IJUPW18t1kMZ97W0LvceZ/view?pli=1',
      figma: 'https://www.figma.com/design/hO1ep7cD0bJJirhCwbUFH3/campusSphere?node-id=2-3&p=f',
    },
    image: '/projects/campussphere.png',
    accent: '#6C4DFF',
    bg: 'linear-gradient(135deg, rgba(108,77,255,0.2), rgba(103,232,249,0.1))',
  },
  {
    id: 2,
    category: 'Full-Stack App',
    title: 'Moodio',
    subtitle: 'Mood Tracking Web Application',
    description:
      'A full-stack mood tracking application with CRUD functionality for mood logging and notes. Features an analytics dashboard for weekly/monthly mood trends and a responsive calendar-based UI with MySQL backend.',
    tech: ['React.js', 'PHP', 'MySQL'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/moodio-fullstack-mood-tracker',
      demo: 'https://drive.google.com/file/d/1lT0c1EMIyGIFi_ru_2EpiWMnLgGqCa9G/view',
    },
    image: '/projects/moodio.png',
    accent: '#8B5CF6',
    bg: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(253,230,138,0.06))',
  },
  {
    id: 3,
    category: 'Full-Stack · Internship',
    title: 'Yamin Designs',
    subtitle: 'Clothing Manufacturing Landing Website',
    description:
      'A modern, responsive landing page and contact system for a custom clothing manufacturing business. Built end-to-end with React, Vite, and Tailwind CSS on the frontend and a Node.js/Express + MongoDB backend. Features smooth Framer Motion animations, a dynamic portfolio showcase, service sections, and a functional quote/contact form that saves directly to the database.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Framer Motion'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/yamin-design-',
      demo: 'https://yamin-design.vercel.app/',
    },
    image: '/projects/yamindesigns.png',
    accent: '#FDBA74',
    bg: 'linear-gradient(135deg, rgba(253,186,116,0.16), rgba(148,60,200,0.10))',
  },
  {
    id: 4,
    category: 'Frontend + UI/UX',
    title: 'BrainBloom',
    subtitle: 'Online Learning Platform',
    description:
      'An online learning platform focused on structured and engaging user experiences. Full UI/UX design in Figma — wireframes, branding, layouts and interactive flows — converted into responsive web interfaces.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/brainbloom-learning-platform',
      demo: 'https://drive.google.com/file/d/1XxgooOgEUz56FRbpBwL5eYgJsa80i1Jr/view',
      figma: 'https://www.figma.com/design/iDq7H1ZZ2IqvP5Fg4qNYAL/BrainBloom_onine_learning_-platform?node-id=5-17&p=f',
    },
    image: '/projects/brainbloom.png',
    accent: '#67E8F9',
    bg: 'linear-gradient(135deg, rgba(103,232,249,0.15), rgba(79,70,229,0.1))',
  },
  {
    id: 5,
    category: 'UI/UX Design',
    title: 'MindPiece',
    subtitle: 'Dyslexia Support Web Application',
    description:
      'An accessibility-focused web application designed for users with dyslexia. Includes a complete scalable design system with typography, colour palette, progress tracking, and reading-friendly interfaces.',
    tech: ['Figma', 'UI/UX Design', 'Accessibility'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/MindPiece-Dyslexia-Support-Web-Application',
      figma: 'https://www.figma.com/design/B1xKyKhxJqGvch9VYtcF8i/SIH-DyslexiaSupport?node-id=23-3&p=f',
    },
    image: '/projects/mindpiece.png',
    accent: '#FDE68A',
    bg: 'linear-gradient(135deg, rgba(253,230,138,0.12), rgba(108,77,255,0.08))',
  },
  {
    id: 6,
    category: 'UI/UX Design',
    title: 'Snap It',
    subtitle: 'Price Comparison Web App',
    description:
      'A responsive UI design for comparing local store prices across different platforms and vendors. Focused on accessibility, usability, and clean interface design with intuitive navigation and strong visual hierarchy.',
    tech: ['Figma', 'UI/UX Design', 'Responsive Design'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/Snap-It-Price-Comparison-Web-App',
      figma: 'https://www.figma.com/design/Bm7yM7wOTdxB0Coo0vHO6w/Snap-it_priceDifferentiator?node-id=0-1&p=f',
    },
    image: '/projects/snapit.png',
    accent: '#A78BFA',
    bg: 'linear-gradient(135deg, rgba(167,139,250,0.15), rgba(103,232,249,0.08))',
  },
  {
    id: 7,
    category: 'UI Design',
    title: 'LILY',
    subtitle: 'E-Commerce UI Design',
    description:
      'A modern e-commerce UI with responsive layouts, cohesive branding, and strong visual hierarchy. Designed for accessibility with clean interface language and a sophisticated design system.',
    tech: ['Figma', 'UI Design', 'Responsive Design'],
    links: {
      github: 'https://github.com/AyadeeAphiwatamorn/E-Commerce-Figma',
      figma: 'https://www.figma.com/design/aoM9TKSORg3ZI6D73KXHEN/Lily-E-com?node-id=72-2&p=f',
    },
    image: '/projects/lily.png',
    accent: '#F9A8D4',
    bg: 'linear-gradient(135deg, rgba(249,168,212,0.12), rgba(139,92,246,0.08))',
  },
]


const EXPERIENCE = [
  {
    icon: '🎨',
    title: 'Creative Director',
    org: 'Apex One Studio',
    date: '2025 – Present',
    location: 'Remote',
    desc: 'Leading creative direction for design projects including branding, social media assets, and UI concepts. Managing visual consistency, design strategy, and collaborative creative workflows.',
  },
  {
    icon: '🖌️',
    title: 'Graphic / UI Designer Intern',
    org: 'YaminDesign',
    date: '2025',
    location: 'Remote',
    desc: 'Designed branding assets, UI layouts, and digital content for business and marketing. Worked on responsive UI concepts and visual identity design for web-based platforms.',
  },
  {
    icon: '💼',
    logo: '/certs/rd_infro.jpg',
    title: 'UI/UX Development Intern',
    org: 'RD INFRO TECHNOLOGY',
    date: 'Oct 2024',
    location: 'Remote',
    desc: 'Designed and developed responsive UI components and landing pages. Translated UI/UX concepts into functional frontend interfaces using modern web technologies.',
  },
]

const EDUCATION = [
  {
    icon: '🎓',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Jain (Deemed-to-be) University',
    date: 'Sep 2023 – Sep 2027',
    location: 'Bangalore, India',
    desc: 'CGPA: 7.824 — Focus on Computer Science fundamentals, web development, and UI/UX design.',
  },
  {
    icon: '📚',
    title: 'High School (Science-Math Stream)',
    org: 'Bodindecha (Sing Singhaseni) School',
    date: '2019 – 2022',
    location: 'Bangkok, Thailand',
    desc: 'Science and Mathematics stream, providing strong analytical foundation.',
  },
]

const SKILLS = [
  {
    icon: '⚛️',
    title: 'Frontend',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    icon: '🎨',
    title: 'UI/UX & Design',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'Design Systems'],
  },
  {
    icon: '⚙️',
    title: 'Backend & Database',
    tags: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Concepts',
    tags: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'XAMPP', 'Data Structures', 'Algorithms'],
  },
]

const CERTIFICATIONS = [
  { logo: '/certs/skillected.png', title: 'Build Interactive Web Applications Using React', issuer: 'SkillEcted', year: '2025' },
  { logo: '/certs/rd_infro.jpg', title: 'UI/UX Designer Certification', issuer: 'RD INFRO TECHNOLOGY', year: '2024' },
  { logo: '/certs/udemy.jpg', title: 'Figma UI/UX Design Essentials', issuer: 'Udemy', year: '2025' },
  { logo: '/certs/microsoft.png', title: 'Fundamentals of UI/UX Design', issuer: 'Microsoft', year: '2025' },
  { logo: '/certs/meta.webp', title: 'Principles of UX/UI Design', issuer: 'Meta', year: '2025' },
  { logo: '/certs/ibm.webp', title: 'Introduction to Artificial Intelligence', issuer: 'IBM', year: '2025' },
]

/* ============================================================
   NAV LINKS
   ============================================================ */
const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)
  const sliderRef = useRef(null)

  // Theme Toggling (Midnight Aurora vs Dreamy Pastel Aurora)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark'
    }
    return 'dark'
  })

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light')
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Mouse-tracking background orbs
  const mouseRef  = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400 })
  const animRef   = useRef(null)
  const pos1      = useRef({ x: 600, y: 400 })
  const pos2      = useRef({ x: 600, y: 400 })
  const pos3      = useRef({ x: 600, y: 400 })
  const domOrb1   = useRef(null)
  const domOrb2   = useRef(null)
  const domOrb3   = useRef(null)

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      // Active section detection
      const sections = NAV_LINKS.map(l => document.getElementById(l.id))
      let current = ''
      sections.forEach(sec => {
        if (sec) {
          const rect = sec.getBoundingClientRect()
          if (rect.top <= 120) current = sec.id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll to section
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Slider
  const goTo = useCallback((idx) => {
    setCurrentSlide(Math.max(0, Math.min(idx, PROJECTS.length - 1)))
  }, [])

  const prevSlide = () => goTo(currentSlide - 1)
  const nextSlide = () => goTo(currentSlide + 1)

  // Keyboard slider control
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goTo(currentSlide - 1)
      if (e.key === 'ArrowRight') goTo(currentSlide + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentSlide, goTo])

  // rAF mouse follower — updates DOM directly (no React state re-renders)
  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t
    const onMove = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove, { passive: true })

    const loop = () => {
      pos1.current.x = lerp(pos1.current.x, mouseRef.current.x, 0.12)
      pos1.current.y = lerp(pos1.current.y, mouseRef.current.y, 0.12)
      pos2.current.x = lerp(pos2.current.x, mouseRef.current.x, 0.055)
      pos2.current.y = lerp(pos2.current.y, mouseRef.current.y, 0.055)
      pos3.current.x = lerp(pos3.current.x, mouseRef.current.x, 0.025)
      pos3.current.y = lerp(pos3.current.y, mouseRef.current.y, 0.025)

      if (domOrb1.current)
        domOrb1.current.style.transform = `translate(${pos1.current.x - 220}px, ${pos1.current.y - 220}px)`
      if (domOrb2.current)
        domOrb2.current.style.transform = `translate(${pos2.current.x - 300}px, ${pos2.current.y - 300}px)`
      if (domOrb3.current)
        domOrb3.current.style.transform = `translate(${pos3.current.x - 180}px, ${pos3.current.y - 180}px)`

      animRef.current = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <div className="portfolio-root">

      {/* ===== GLOBAL MOUSE FOLLOWER ORBS ===== */}
      <div ref={domOrb1} className="mouse-orb mouse-orb-1" aria-hidden="true" />
      <div ref={domOrb2} className="mouse-orb mouse-orb-2" aria-hidden="true" />
      <div ref={domOrb3} className="mouse-orb mouse-orb-3" aria-hidden="true" />

      {/* ===== NAVBAR ===== */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar-inner">
          <span className="navbar-logo">Ayadee.</span>
          <div className="navbar-links">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                className={`nav-link${activeSection === link.id ? ' active' : ''}`}
                onClick={() => scrollTo(link.id)}
                aria-label={`Navigate to ${link.label}`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <button 
            className={`theme-toggle-switch ${theme}`} 
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span className="toggle-track">
              <span className="toggle-thumb">
                {theme === 'dark' ? '🌙' : '☀️'}
              </span>
            </span>
          </button>

          <a
            href="/Ayadee_ResumeV1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-cta"
            aria-label="Download CV"
          >
            Download CV ↓
          </a>
          <button className="mobile-menu-btn" aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section" aria-label="Hero introduction">
        <div className="hero-bg" />
        <div className="hero-aurora" />
        <div className="hero-noise" />

        {/* Sunset atmospheric blobs — diffused, dreamy ambient light */}
        <div className="sunset-blob sunset-blob-pink"   aria-hidden="true" />
        <div className="sunset-blob sunset-blob-peach"  aria-hidden="true" />
        <div className="sunset-blob sunset-blob-yellow" aria-hidden="true" />
        <div className="sunset-blob sunset-blob-indigo" aria-hidden="true" />

        <div className="container">
          <div className="hero-content">

            {/* ── LEFT: Text content ── */}
            <div className="hero-left" style={{ animation: 'fadeInUp 0.8s ease both' }}>

              {/* Status badge */}
              <div className="hero-status-badge" style={{ display: 'inline-flex', marginBottom: '20px' }}>
                <span className="status-dot" />
                Available for work
              </div>

              {/* Name */}
              <h1 className="hero-name">
                Hi, I'm{' '}
                <span className="gradient-text">Ayadee Aphiwatamorn</span>
              </h1>

              {/* Title */}
              <p className="hero-title">
                <strong>UI/UX Designer</strong> &amp; <strong>Full-Stack Web Developer</strong>
              </p>

              {/* Summary */}
              <p className="hero-summary">
                I'm a Computer Science student passionate about design, development, and creating experiences that make a difference. I love transforming ideas into polished, user-friendly products through thoughtful design and clean code.
              </p>

              {/* Nav pills */}
              <div className="hero-nav-pills" role="navigation" aria-label="Section shortcuts">
                {NAV_LINKS.map(link => (
                  <button
                    key={link.id}
                    className="hero-nav-pill"
                    onClick={() => scrollTo(link.id)}
                    aria-label={`Go to ${link.label} section`}
                  >
                    {link.label === 'Projects'       && '🚀'}
                    {link.label === 'Experience'     && '💼'}
                    {link.label === 'Skills'         && '⚡'}
                    {link.label === 'Certifications' && '🏆'}
                    {link.label === 'Contact'        && '✉️'}
                    {link.label}
                  </button>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="hero-actions">
                <a
                  href="/Ayadee_ResumeV1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  aria-label="Download resume PDF"
                >
                  ↓ Download CV
                </a>
                <button
                  className="btn-outline"
                  onClick={() => scrollTo('contact')}
                  aria-label="Go to contact section"
                >
                  Get In Touch
                </button>

                <button 
                  className={`theme-toggle-switch ${theme}`} 
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  <span className="toggle-track">
                    <span className="toggle-thumb">
                      {theme === 'dark' ? '🌙' : '☀️'}
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* ── RIGHT: Full-size profile picture ── */}
            <div className="hero-right" style={{ animation: 'fadeInScale 0.9s ease 0.2s both' }}>
              <div className="hero-photo-frame">
                {/* Glow rings */}
                <div className="photo-glow-ring photo-glow-ring-1" />
                <div className="photo-glow-ring photo-glow-ring-2" />
                <div className="photo-glow-ring photo-glow-ring-3" />
                <img
                  src="/pfp.jpg"
                  alt="Ayadee Aphiwatamorn"
                  className="hero-photo-img"
                  loading="eager"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll-indicator" aria-hidden="true">
          <div className="scroll-mouse" />
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section id="projects" className="section projects-section" aria-label="Projects showcase">
        <div className="projects-bg-orb" aria-hidden="true" />
        <div className="container">
          <div className="section-header">
            <div className="section-label">Work</div>
            <h2>Featured Projects</h2>
            <p>A showcase of my latest web apps and UI/UX design work</p>
          </div>

          <div className="slider-wrapper" ref={sliderRef}>
            {/* Viewport */}
            <div className="slider-viewport" role="region" aria-label="Project slider" aria-live="polite">
              <div
                className="slider-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {PROJECTS.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="project-card"
                    role="article"
                    aria-label={proj.title}
                    aria-hidden={idx !== currentSlide}
                    style={{ '--proj-accent': proj.accent }}
                  >
                    {/* Visual */}
                    <div className="project-card-visual">
                      <div
                        className="project-card-mockup-bg"
                        style={{ background: proj.bg, position: 'absolute', inset: 0 }}
                      />
                      <div className="project-card-mockup" style={{ position: 'relative', zIndex: 1 }}>
                        {proj.image ? (
                          <img src={proj.image} alt={proj.title} className="project-mockup-img" />
                        ) : (
                          <span style={{ fontSize: '4rem' }}>{proj.emoji}</span>
                        )}
                      </div>
                      <div className="project-number">{String(idx + 1).padStart(2, '0')}</div>
                    </div>

                    {/* Content */}
                    <div className="project-card-content">
                      <span className="project-category">{proj.category}</span>
                      <div>
                        <h3 className="project-title">{proj.title}</h3>
                        <p style={{ fontSize: '0.82rem', color: 'var(--color-lavender)', marginTop: '4px', fontWeight: 500 }}>
                          {proj.subtitle}
                        </p>
                      </div>
                      <p className="project-description">{proj.description}</p>

                      <div className="project-tech-stack">
                        {proj.tech.map(t => (
                          <span key={t} className="tech-tag">{t}</span>
                        ))}
                      </div>

                      <div className="project-links">
                        {proj.links.github && (
                          <a
                            href={proj.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn ghost"
                            aria-label={`${proj.title} GitHub repository`}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                            </svg>
                            GitHub
                          </a>
                        )}
                        {proj.links.demo && proj.links.demo !== '#' && (
                          <a
                            href={proj.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn primary"
                            aria-label={`${proj.title} live demo`}
                          >
                            ↗ Live Demo
                          </a>
                        )}
                        {proj.links.figma && (
                          <a
                            href={proj.links.figma}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn ghost"
                            aria-label={`${proj.title} Figma design`}
                          >
                            <svg width="14" height="14" viewBox="0 0 38 57" fill="currentColor">
                              <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
                              <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83"/>
                              <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z" fill="#FF7262"/>
                              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
                              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
                            </svg>
                            Figma
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="slider-controls">
              <div className="slider-dots" role="tablist" aria-label="Project navigation dots">
                {PROJECTS.map((_, idx) => (
                  <button
                    key={idx}
                    id={`slider-dot-${idx}`}
                    className={`slider-dot${idx === currentSlide ? ' active' : ''}`}
                    onClick={() => goTo(idx)}
                    aria-label={`Go to project ${idx + 1}`}
                    aria-selected={idx === currentSlide}
                    role="tab"
                  />
                ))}
              </div>

              <div className="slider-counter">
                <span>{String(currentSlide + 1).padStart(2, '0')}</span>
                <span style={{ opacity: 0.4, margin: '0 2px' }}>/</span>
                <span>{String(PROJECTS.length).padStart(2, '0')}</span>
              </div>

              <div className="slider-arrows">
                <button
                  id="slider-prev"
                  className="slider-arrow"
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  aria-label="Previous project"
                >
                  ←
                </button>
                <button
                  id="slider-next"
                  className="slider-arrow"
                  onClick={nextSlide}
                  disabled={currentSlide === PROJECTS.length - 1}
                  aria-label="Next project"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE & EDUCATION ===== */}
      <section id="experience" className="section experience-section" aria-label="Experience and education">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Background</div>
            <h2>Experience & Education</h2>
            <p>My professional journey and academic background</p>
          </div>

          <div className="experience-grid">
            {/* Work Experience */}
            <div>
              <div className="exp-column-title">
                <div className="exp-icon-badge">💼</div>
                Work Experience
              </div>
              <div className="timeline">
                {EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot" aria-hidden="true">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.org} className="timeline-dot-img" />
                      ) : (
                        exp.icon
                      )}
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-header">
                        <span className="timeline-title">{exp.title}</span>
                        <span className="timeline-date">{exp.date}</span>
                      </div>
                      <div className="timeline-org">{exp.org}</div>
                      <p className="timeline-desc">{exp.desc}</p>
                      <div className="timeline-meta">📍 {exp.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="exp-column-title">
                <div className="exp-icon-badge">🎓</div>
                Education
              </div>
              <div className="timeline">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot" aria-hidden="true">
                      {edu.logo ? (
                        <img src={edu.logo} alt={edu.org} className="timeline-dot-img" />
                      ) : (
                        edu.icon
                      )}
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-header">
                        <span className="timeline-title">{edu.title}</span>
                        <span className="timeline-date">{edu.date}</span>
                      </div>
                      <div className="timeline-org">{edu.org}</div>
                      <p className="timeline-desc">{edu.desc}</p>
                      <div className="timeline-meta">📍 {edu.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section id="skills" className="section skills-section" aria-label="Technical skills">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Expertise</div>
            <h2>Technical Skills</h2>
            <p>Technologies and tools I work with</p>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill, idx) => (
              <div key={idx} className="skill-card">
                <span className="skill-card-icon">{skill.icon}</span>
                <h4 className="skill-card-title">{skill.title}</h4>
                <div className="skill-tags">
                  {skill.tags.map(tag => (
                    <span key={tag} className="skill-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CERTIFICATIONS SECTION ===== */}
      <section id="certifications" className="section certs-section" aria-label="Certifications">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Learning</div>
            <h2>Certifications</h2>
            <p>Professional certifications and completed courses</p>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="cert-card"
                role="article"
                aria-label={cert.title}
              >
                <div className="cert-icon">
                  {cert.logo ? (
                    <img src={cert.logo} alt={cert.issuer} className="cert-logo-img" />
                  ) : (
                    cert.icon
                  )}
                </div>
                <div className="cert-info">
                  <div className="cert-title">{cert.title}</div>
                  <div className="cert-issuer">{cert.issuer}</div>
                  <div className="cert-year">{cert.year}</div>
                </div>
                <span className="cert-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER / CONTACT ===== */}
      <footer id="contact" className="footer" role="contentinfo" aria-label="Contact information">
        {/* Animated background — mirrors hero atmosphere */}
        <div className="footer-noise" aria-hidden="true" />
        <div className="footer-blob footer-blob-violet" aria-hidden="true" />
        <div className="footer-blob footer-blob-plum"   aria-hidden="true" />
        <div className="footer-blob footer-blob-peach"  aria-hidden="true" />
        <div className="footer-blob footer-blob-yellow" aria-hidden="true" />

        <div className="container">
          <div className="footer-content">
            {/* Left */}
            <div className="footer-left">
              <h2 className="footer-name gradient-text">Let's Connect</h2>
              <p className="footer-tagline">
                I'm always open to new opportunities, collaborations, or just a friendly chat about design and development. Feel free to reach out!
              </p>

              <div className="footer-contact-list">
                <a
                  href="mailto:ayadee.aphiwatamorn@gmail.com"
                  className="footer-contact-item"
                  aria-label="Send email to Ayadee"
                >
                  <div className="footer-contact-icon">✉️</div>
                  <span>ayadee.aphiwatamorn@gmail.com</span>
                </a>
                <a
                  href="tel:+919611251594"
                  className="footer-contact-item"
                  aria-label="Call Ayadee"
                >
                  <div className="footer-contact-icon">📞</div>
                  <span>+91 96 1125 1594<br></br>+66 86 844 1600</span>
                </a>
                <a
                  href="https://linkedin.com/in/Ayadee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item"
                  aria-label="Ayadee's LinkedIn profile"
                >
                  <div className="footer-contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </div>
                  <span>linkedin.com/in/Ayadee</span>
                </a>
                <a
                  href="https://github.com/AyadeeAphiwatamorn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item"
                  aria-label="Ayadee's GitHub profile"
                >
                  <div className="footer-contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </div>
                  <span>github.com/AyadeeAphiwatamorn</span>
                </a>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">📍</div>
                  <span>Bangalore, India/ Bangkok, Thailand</span>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="footer-right">
              <p className="footer-cta-text">
                Download my full résumé<br />for more details
              </p>
              <a
                href="/Ayadee_ResumeV1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                aria-label="Download resume PDF"
              >
                ↓ Download CV
              </a>
              <div className="footer-socials">
                <a
                  href="https://github.com/AyadeeAphiwatamorn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="GitHub"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/in/Ayadee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a
                  href="mailto:ayadee.aphiwatamorn@gmail.com"
                  className="icon-link"
                  aria-label="Email"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2026 <span>Ayadee Aphiwatamorn</span>. All rights reserved.
            </p>
            <p className="footer-made-with">
              Made with <span className="heart">♥</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

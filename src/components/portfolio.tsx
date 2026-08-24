"use client"

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  ExternalLink,
  Mail,
  Menu,
  MapPin,
  MoveUpRight,
  Sparkles,
  X,
} from 'lucide-react'

type Project = { title: string; type: 'frontend' | 'mobile' | 'vr'; label: string; year: string; description: string; role: string; image: string; link: string; tools: string[] }

type Experience = { period: string; role: string; company: string; detail: string; bullets: string[] }

const projects: Project[] = [
  { title: 'ByteForge', type: 'frontend', label: 'Frontend / Product design', year: '2025', description: 'Interactive learning platform that brings video, text, dashboards, and an AI chatbot into one focused learning experience.', role: 'Frontend Developer', image: '/figmaByteForge.jpg', link: 'https://github.com/adrianjremia/byteforge', tools: ['React', 'Figma', 'UI systems'] },
  { title: 'EcoRescue', type: 'vr', label: 'VR / Gameplay', year: '2025', description: 'An immersive environmental awareness game where players solve pollution scenarios through hands-on industrial clean-up missions.', role: 'Gameplay Developer', image: '/unityProject.jpg', link: 'https://github.com/adrianjremia/EcoRescueVR', tools: ['Unity', 'XR Toolkit', 'C#'] },
  { title: 'Codet.id', type: 'mobile', label: 'Mobile / Machine learning', year: '2024', description: 'Android companion for Indonesian farmers that helps detect coconut tree diseases earlier with image-based classification.', role: 'Mobile Developer', image: '/codetFigma.jpg', link: 'https://github.com/adrianjremia/codet.id', tools: ['Kotlin', 'Compose', 'Firebase'] },
]

const experiences: Experience[] = [
  { period: 'Apr — Aug 2026', role: 'Finance Intern', company: 'PT Adiguna Metalindo Abadi', detail: 'Finance operations', bullets: ['Prepared invoices, payment slips, checks, and tax invoices for company transactions.', 'Managed document exchange, Cash Transfer Requests, and bank guarantee documentation.', 'Recorded financial transactions in Accurate accounting software.'] },
  { period: 'Sep — Dec 2025', role: 'IT Intern', company: 'SEAMEO CECCEP', detail: 'Product & communication', bullets: ['Developed the web interface for the E-Training platform and its evaluation flows.', 'Designed database schemas to manage training data and improve the user experience.', 'Served as liaison officer for international delegates at the 8th Governing Board Meeting.'] },
  { period: 'Sep — Dec 2024', role: 'Mobile Development Cohort', company: 'Bangkit Academy', detail: '900+ hours · Kampus Merdeka', bullets: ['Built Codet.id as a capstone mobile app with Kotlin, Jetpack Compose, and Firebase.', 'Selected among Indonesian students for a project-based career readiness program.', 'Completed technical, soft-skill, and English courses for a global tech career.'] },
]

const skills = ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Kotlin', 'Python', 'C++', 'Unity', 'Tailwind CSS', 'Figma', 'SQL', 'Git']

function App() {
  const [filter, setFilter] = useState<'all' | Project['type']>('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const visibleProjects = useMemo(() => filter === 'all' ? projects : projects.filter((project) => project.type === filter), [filter])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.5] })
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  return <div className="site-shell">
    <header className="site-header">
      <button className="wordmark" onClick={() => goTo('home')} aria-label="Back to home"><span>AJK</span><small>Portfolio / 2026</small></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {['home', 'work', 'experience', 'about'].map((id) => <button key={id} className={active === id ? 'active' : ''} onClick={() => goTo(id)}>{id}</button>)}
        <a className="nav-resume" href="/CV-Adrian-Jeremia-Kurniawan.pdf" download>Download CV <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy reveal"><p className="eyebrow"><span className="eyebrow-dot" /> Informatics Engineer · Jakarta, Indonesia</p><h1>Building useful<br /><em>digital worlds.</em></h1><p className="hero-intro">I&apos;m Adrian — a frontend and mobile developer who turns complex ideas into clear, human experiences. I also build immersive worlds with VR.</p><div className="hero-actions"><button className="button button-fill" onClick={() => goTo('work')}>Explore my work <ArrowDownRight size={17} /></button><button className="text-link" onClick={() => goTo('about')}>More about me <ChevronRight size={16} /></button></div></div>
        <div className="hero-visual reveal"><div className="portrait-frame"><img src="/main.jpg" alt="Adrian Jeremia Kurniawan" /><span className="portrait-label">Available for<br />new opportunities</span></div><div className="orbit-note note-one">01 <span>Frontend</span></div><div className="orbit-note note-two">02 <span>Mobile</span></div><div className="hero-mark">✳</div></div>
        <div className="hero-footer"><span>Scroll to explore</span><div className="scroll-line" /><span className="hero-location"><MapPin size={14} /> ID / 06°12&apos;S</span></div>
      </section>

      <section className="statement section-wrap"><p className="section-kicker">/ A little context</p><div className="statement-grid"><h2>Curious by default.<br /><span>Intentional by design.</span></h2><div><p>I&apos;m an Informatics Engineering student at Universitas Padjadjaran with a GPA of 3.75. My work sits where technology, visual systems, and real-world problem solving meet.</p><button className="text-link" onClick={() => goTo('about')}>Read my story <ChevronRight size={16} /></button></div></div></section>

      <section id="work" className="work section-wrap"><div className="section-heading"><div><p className="section-kicker">/ Selected work</p><h2>Things I&apos;ve <span>made.</span></h2></div><span className="count">03 projects</span></div><div className="filters" role="tablist" aria-label="Filter projects">{(['all', 'frontend', 'mobile', 'vr'] as const).map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item === 'all' ? 'All work' : item === 'vr' ? 'VR / Game' : item}</button>)}</div><div className="project-grid">{visibleProjects.map((project, index) => <a className="project-card" href={project.link} target="_blank" rel="noreferrer" key={project.title}><div className="project-image"><img src={project.image} alt={`${project.title} project preview`} /><span className="project-index">0{index + 1}</span><span className="project-arrow"><MoveUpRight size={20} /></span></div><div className="project-meta"><p>{project.label}</p><span>{project.year}</span></div><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tool-list">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></a>)}</div></section>

      <section id="experience" className="experience section-wrap"><div className="section-heading"><div><p className="section-kicker">/ On the way</p><h2>Experience &amp; <span>growth.</span></h2></div><BriefcaseBusiness className="heading-icon" size={32} /></div><div className="timeline">{experiences.map((item) => <article className="timeline-item" key={item.company}><div className="timeline-period">{item.period}</div><div className="timeline-marker" /><div className="timeline-content"><p className="role-label">{item.detail}</p><h3>{item.role}</h3><h4>{item.company}</h4><ul>{item.bullets.map((bullet) => <li key={bullet}><Check size={14} />{bullet}</li>)}</ul></div></article>)}</div></section>

      <section id="about" className="about section-wrap"><div className="about-top"><p className="section-kicker">/ Beyond the code</p><h2>Always learning,<br /><span>always building.</span></h2><p className="about-copy">Outside of projects, I&apos;ve led assessment teams, organized student initiatives, and learned how thoughtful communication can make a team move better. I care about details, but I care more about making things matter.</p></div><div className="about-columns"><div><p className="mini-label">Toolkit</p><div className="skill-cloud">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div><p className="mini-label">Currently</p><p className="current-note"><Sparkles size={17} /> Open to opportunities in frontend engineering, mobile development, and product design.</p><div className="languages"><span>Indonesian <small>Native</small></span><span>English <small>Proficient</small></span></div></div></div></section>

      <section className="contact section-wrap"><div><p className="section-kicker">/ Let&apos;s connect</p><h2>Have a good idea?<br /><span>Let&apos;s make it real.</span></h2></div><a className="contact-button" href="mailto:adrianjk96@gmail.com">Say hello <ArrowUpRight /></a></section>
    </main>

    <footer className="site-footer"><span>© 2026 Adrian Jeremia Kurniawan</span><div className="footer-links"><a href="mailto:adrianjk96@gmail.com"><Mail size={15} /> Email</a><a href="https://www.linkedin.com/in/adrian-jeremia-kurniawan/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> LinkedIn</a><a href="https://github.com/adrianjremia" target="_blank" rel="noreferrer"><ExternalLink size={15} /> GitHub</a><a href="https://www.instagram.com/adrianjremia/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> Instagram</a></div></footer>
  </div>
}

export default App

import { useEffect, useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, Award, ChevronRight, Code2, ExternalLink,
  GraduationCap, Mail, Menu, X, MapPin,
  Trophy, BriefcaseBusiness, Database, BrainCircuit, Terminal,
} from 'lucide-react'
import { profile, projects, skills } from './data/profile'
import profilePhoto from './assets/profile_photo.jpeg'
import './App.css'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const [formStatus, setFormStatus] = useState('')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -55%', threshold: [0.05, 0.2, 0.5] },
    )
    navItems.forEach((item) => {
      const section = document.getElementById(item.toLowerCase())
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedProject])

  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } }

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()
    if (!name || !email || !message) {
      setFormStatus('Please complete all fields.')
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
    setFormStatus('Opening your email app…')
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Ayush Raj home">
          <span>AR</span><b>Ayush Raj</b>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item}
              className={activeSection === item.toLowerCase() ? 'active' : ''}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
        <a className="nav-resume" href="/Ayush_Raj_Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Ayush Raj resume">
          <ExternalLink size={16} /> Resume
        </a>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Hello, I’m</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              Ayush <span>Raj</span>
            </motion.h1>
            <p className="hero-role">Full Stack Developer <i /> Software Developer</p>
            <p className="hero-lead">Building meaningful digital experiences through full-stack engineering, problem-solving and applied AI.</p>
            <p className="hero-note">From solving real-world problems to building intelligent applications, I enjoy turning ideas into products that create impact.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore My Work <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="/Ayush_Raj_Resume.pdf" target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> View Resume</a>
            </div>
            <div className="social-row" aria-label="Social profiles">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink /></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Terminal /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            </div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }}>
            <div className="red-architecture" />
            <div className="portrait-frame">
              <img className="portrait-image" src={profilePhoto} alt="Ayush Raj" />
            </div>
            <div className="hero-status"><span /> Currently building <strong>FoodLoop</strong></div>
          </motion.div>
        </section>

        <section className="section about-section" id="about">
          <motion.div className="section-heading" {...reveal}>
            <p className="kicker">01 — ABOUT</p>
            <h2>Curious by nature.<br /><span>Builder by practice.</span></h2>
          </motion.div>
          <motion.div className="about-grid" {...reveal}>
            <div className="about-card">
              <p>My journey in technology is driven by curiosity and a desire to build things that solve real problems.</p>
              <p>During my MCA journey at Pondicherry University, I developed an interest in software development, full-stack engineering and artificial intelligence.</p>
              <p>I enjoy learning by building—from full-stack applications and machine learning experiments to algorithmic problem solving.</p>
            </div>
            <div className="education-timeline">
              <article>
                <div className="timeline-mark"><GraduationCap /></div>
                <div><span>2025 — 2027</span><h3>Master of Computer Applications</h3><p>Pondicherry University · Currently pursuing</p></div>
              </article>
              <article>
                <div className="timeline-mark"><GraduationCap /></div>
                <div><span>Graduated 2024</span><h3>Bachelor of Science</h3><p>Indira Gandhi National Open University, Delhi</p></div>
              </article>
            </div>
          </motion.div>
        </section>

        <section className="section skills-section" id="skills">
          <motion.div className="section-heading" {...reveal}>
            <p className="kicker">02 — SKILLS</p>
            <h2>My development <span>toolkit</span></h2>
          </motion.div>
          <div className="skill-grid">
            {skills.map((group, index) => (
              <motion.article className="skill-card" key={group.title} {...reveal} transition={{ delay: index * 0.04 }}>
                <div className="skill-icon">
                  {index === 0 ? <Code2 /> : index === 3 ? <BrainCircuit /> : index === 4 ? <Database /> : <Terminal />}
                </div>
                <h3>{group.title}</h3>
                <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <motion.div className="section-heading projects-heading" {...reveal}>
            <div><p className="kicker">03 — SELECTED WORK</p><h2>Projects that <span>solve problems</span></h2></div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">View GitHub <ArrowRight size={16} /></a>
          </motion.div>
          <div className="project-list">
            {projects.map((project) => (
              <motion.article className={`project-card project-${project.id}`} key={project.id} {...reveal}>
                <button className="project-preview" type="button" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title} case study`}>
                  <div className="project-number">{project.number}</div>
                  <div className="dashboard-preview">
                    <div className="preview-top"><i /><i /><i /></div>
                    <div className="preview-body">
                      <aside><b /><b /><b /><b /></aside>
                      <div className="preview-main">
                        <div className="preview-title" />
                        <div className="preview-metrics"><span /><span /><span /></div>
                        <div className="preview-chart">
                          {[48, 72, 56, 86, 64, 92, 70].map((height, bar) => <i key={bar} style={{ height: `${height}%` }} />)}
                        </div>
                      </div>
                    </div>
                  </div>
                  {project.id === 'admission-agent' && <div className="chat-preview"><span>Hello! How can I help with admissions?</span><b>Ask me about courses and eligibility.</b></div>}
                </button>
                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    <button type="button" onClick={() => setSelectedProject(project)}>View Case Study <ChevronRight size={16} /></button>
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live</a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <motion.div className="section-heading" {...reveal}>
            <p className="kicker">04 — EXPERIENCE</p>
            <h2>Learning through <span>real work</span></h2>
          </motion.div>
          <motion.article className="experience-card" {...reveal}>
            <div className="experience-logo"><BriefcaseBusiness /></div>
            <div className="experience-main">
              <p>June 2026 — August 2026</p>
              <h3>Green Skills and Applied AI Intern</h3>
              <h4>1M1B — One Million for One Billion</h4>
              <p>Worked on a technology-driven solution addressing food waste and sustainability challenges, developing FoodLoop with data analysis, machine learning and full-stack development.</p>
            </div>
            <div className="experience-recognition">
              <span><Trophy /> Top 20 project in India</span>
              <span><Award /> Young Innovators in Residence 2026</span>
            </div>
          </motion.article>
        </section>

        <section className="section achievements-section" id="achievements">
          <motion.div className="section-heading" {...reveal}>
            <p className="kicker">05 — ACHIEVEMENTS</p>
            <h2>Learning. Building. <span>Exploring.</span></h2>
          </motion.div>
          <div className="achievement-grid">
            {[
              ['Top 20 in India', 'FoodLoop recognition in the 1M1B Green Skills and Applied AI program.'],
              ['Young Innovators', 'Advanced to Young Innovators in Residence 2026.'],
              ['NIT Trichy', 'Participated in Version26 — All India MCA Meet.'],
              ['Smart India Hackathon', 'Participated in internal hackathon activities.'],
              ['Tourism AI Concept', 'Worked on an AI-powered tourism growth and demand management concept.'],
              ['Hackathon Recognition', 'Secured first position in the World Tourism Day hackathon and Department of Tourism case study competition, as applicable to team achievements.'],
              ['Christ University', 'Participated in technology events and a 24-hour hackathon.'],
              ['Campus Activities', 'Participated in college technical and extracurricular activities.'],
            ].map(([title, detail], index) => (
              <motion.article key={title} {...reveal}>
                <span>0{index + 1}</span><Trophy /><h3>{title}</h3><p>{detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section beyond-section">
          <motion.div className="coding-panel" {...reveal}>
            <div>
              <p className="kicker">06 — PROBLEM SOLVING</p>
              <h2>Java-powered <span>DSA practice</span></h2>
              <p><strong>150+ problems</strong> solved on LeetCode with Java as the primary DSA language.</p>
              <div className="tag-list">
                {['Arrays', 'Strings', 'HashMap', 'Sliding Window', 'Recursion', 'Dynamic Programming', 'Graphs', 'Trees'].map((item) => <span key={item}>{item}</span>)}
              </div>
              <a className="button button-dark" href={profile.leetcode} target="_blank" rel="noreferrer">Visit LeetCode <ArrowRight size={16} /></a>
            </div>
            <div className="code-window" aria-hidden="true">
              <div className="code-window-bar"><i /><i /><i /><b>solution.java</b></div>
              <pre><code><em>class</em> Solution {'{'}{'\n'}  <em>public</em> {'int'} solve({'int'}[] nums) {'{'}{'\n'}    <b>// iterate. reason. optimize.</b>{'\n'}    <em>return</em> 0;{'\n'}  {'}'}{'\n'}{'}'}</code></pre>
            </div>
          </motion.div>

          <motion.div className="certifications" {...reveal}>
            <div className="section-heading compact"><p className="kicker">CERTIFICATIONS</p><h2>Professional <span>learning</span></h2></div>
            <div className="certificate-grid">
              {[1, 2, 3].map((item) => (
                <article key={item}><Award /><div><span>NPTEL</span><h3>Certificate {item}</h3><p>Name, date and verification link to be added.</p></div></article>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="contact-section" id="contact">
          <motion.div className="contact-banner" {...reveal}>
            <div><p className="kicker light">07 — CONTACT</p><h2>Have a project in mind?<br /><span>Let’s build something meaningful.</span></h2></div>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Start a Conversation <ArrowRight size={17} /></a>
          </motion.div>
          <div className="contact-grid">
            <div className="contact-details">
              <h3>Let’s connect</h3>
              <p>I’m open to software development opportunities, internships and meaningful projects.</p>
              <a href={`mailto:${profile.email}`}><Mail /><span><small>Email</small>{profile.email}</span></a>
              <span className="location"><MapPin /><span><small>Location</small>{profile.location}</span></span>
              <div className="contact-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink /> LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer"><Code2 /> GitHub</a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer"><Terminal /> LeetCode</a>
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
              <label>Message<textarea name="message" rows={5} placeholder="Tell me about the opportunity or project" required /></label>
              <button className="button button-primary" type="submit">Send via Email <Mail size={16} /></button>
              <p className="form-status" aria-live="polite">{formStatus || 'This form opens your email app. A form backend is not configured.'}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home"><span>AR</span><b>Ayush Raj</b></a>
        <p>Full Stack Developer · Software Engineer in the making.</p>
        <div><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
        <small>© {new Date().getFullYear()} Ayush Raj. Built with purpose.</small>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button>
            <p className="project-category">{selectedProject.category}</p>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <h3>{selectedProject.subtitle}</h3>
            <div className="modal-grid">
              <div><h4>Problem</h4><p>{selectedProject.problem}</p></div>
              <div><h4>Solution & implementation</h4><p>{selectedProject.solution}</p></div>
              <div><h4>My contribution</h4><p>{selectedProject.contribution}</p></div>
              <div><h4>Key features</h4><ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
            </div>
            {selectedProject.achievement && <div className="achievement-note"><Award /> {selectedProject.achievement}</div>}
            <div className="tag-list">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="project-actions modal-actions">
              {selectedProject.live && <a href={selectedProject.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live Project</a>}
              {selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App

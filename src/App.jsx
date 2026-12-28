import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const skills = [
    {
      category: 'Mobile Development',
      items: ['Flutter', 'Dart', 'BLoC', 'REST APIs'],
    },
    {
      category: 'Backend Development',
      items: ['C#', '.NET', 'ASP.NET', 'SQL'],
    },
    {
      category: 'Frontend Development',
      items: ['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS'],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'Jira', 'VS Code'],
    },
  ]

  const experience = [
    {
      number: '01',
      role: 'Mobile Development & Product Testing',
      company: 'Tokma',
      type: 'Mobile Development',
      description:
        'Worked with Flutter-based mobile applications, contributed to mobile development activities, and gained hands-on exposure to product testing and issue tracking.',
      tags: ['Flutter', 'Dart', 'BLoC', 'Jira'],
    },
    {
      number: '02',
      role: '.NET Backend Development Intern',
      company: 'Software Development Internship',
      type: 'Backend Development',
      description:
        'Gained practical experience in backend web application development using C# and the .NET ecosystem.',
      tags: ['C#', '.NET', 'Backend', 'Web Applications'],
    },
  ]

  const projects = [
    {
      number: '01',
      name: 'My Portfolio',
      category: 'PERSONAL WEBSITE',
      description:
        'A personal portfolio built to showcase my technical background, development experience, skills, and ongoing learning journey.',
      technologies: ['React', 'Vite', 'CSS', 'Cloudflare'],
      link: 'https://my-portfolio-2026.shubham-gautam616.workers.dev/',
      linkText: 'Live Website',
    },
    {
      number: '02',
      name: 'More Coming Soon',
      category: 'IN PROGRESS',
      description:
        "I'm continuously learning and building projects to strengthen my frontend and full-stack development skills.",
      technologies: ['TypeScript', 'React', 'Node.js'],
      link: null,
      linkText: null,
    },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio" id="home">

      {/* Background decoration */}
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          shubham<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            ),
          )}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">

          <div className="availability">
            <span className="status-dot" />
            SOFTWARE DEVELOPER
          </div>

          <p className="greeting">Hello, I'm Shubham 👋</p>

          <h1>
            Building ideas
            <br />
            into <span>digital</span>
            <br />
            experiences.
          </h1>

          <h2>
            Electrical Engineer <span>×</span> Software Developer
          </h2>

          <p className="hero-description">
            I enjoy turning ideas into practical software solutions.
            From Flutter mobile applications and backend development
            to exploring modern web technologies, I'm always learning,
            building, and improving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/sgshubham616"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Developer visual */}
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="developer-card">
            <div className="developer-card-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>developer.js</span>
              <span className="card-menu">•••</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {'{'}</p>
              <p className="code-indent">
                name: <span className="code-green">'Shubham Gautam'</span>,
              </p>
              <p className="code-indent">
                background: <span className="code-green">'Electrical Engineering'</span>,
              </p>
              <p className="code-indent">
                role: <span className="code-green">'Software Developer'</span>,
              </p>
              <p className="code-indent">
                focus: [
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'Mobile Development'</span>,
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'Backend Development'</span>,
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'Web Development'</span>
              </p>
              <p className="code-indent">],</p>
              <p className="code-indent">
                mindset: <span className="code-green">'Always Learning'</span>
              </p>
              <p>{'}'}</p>
              <p className="code-comment">
                // Turning curiosity into code.
              </p>
            </div>

            <div className="developer-card-footer">
              <span><i /> Available for opportunities</span>
              <span>01 / 01</span>
            </div>
          </div>

          <div className="floating-badge badge-top">
            <span>✦</span> Creative Thinking
          </div>

          <div className="floating-badge badge-bottom">
            <span>⌘</span> Always Building
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      {/* About */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="section-number">01 / ABOUT ME</span>
          <span className="section-line" />
        </div>

        <div className="about-grid">
          <div>
            <h2 className="section-title">
              Engineering mindset.
              <br />
              <span>Developer perspective.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              My journey started with Electrical Engineering, where
              I developed an interest in technology, systems, and
              problem-solving.
            </p>

            <p>
              Over time, that curiosity led me into software development.
              I've gained practical exposure to Flutter mobile development,
              backend web applications, and product testing.
            </p>

            <p>
              Today, I'm expanding my skills in modern frontend and
              full-stack technologies, with a focus on building
              useful, reliable, and user-friendly applications.
            </p>

            <a href="#experience" className="text-link">
              Explore my experience <span>↗</span>
            </a>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-icon">⌘</span>
            <strong>Mobile</strong>
            <p>Development experience</p>
          </div>

          <div className="stat-item">
            <span className="stat-icon">⌁</span>
            <strong>Backend</strong>
            <p>Development exposure</p>
          </div>

          <div className="stat-item">
            <span className="stat-icon">✳</span>
            <strong>Frontend</strong>
            <p>Growing my skills</p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <span className="section-number">02 / EXPERIENCE</span>
          <span className="section-line" />
        </div>

        <div className="section-intro">
          <h2 className="section-title">
            Where I've <span>been building.</span>
          </h2>

          <p>
            Practical experience, continuous learning, and a growing
            understanding of software development.
          </p>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={item.number}>
              <span className="experience-number">{item.number}</span>

              <div className="experience-details">
                <span className="experience-type">{item.type}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>

                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <span className="experience-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <span className="section-number">03 / TECH STACK</span>
          <span className="section-line" />
        </div>

        <div className="section-intro">
          <h2 className="section-title">
            Tools of my <span>trade.</span>
          </h2>

          <p>
            Technologies I've worked with and tools I'm exploring
            as I continue to grow as a developer.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card" key={group.category}>
              <span className="skill-index">
                0{index + 1}
              </span>

              <h3>{group.category}</h3>

              <div className="skill-items">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <span className="section-number">04 / SELECTED WORK</span>
          <span className="section-line" />
        </div>

        <div className="section-intro">
          <h2 className="section-title">
            Things I've <span>been building.</span>
          </h2>

          <p>
            A growing collection of work, experiments, and projects
            from my development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-visual">
                <span className="project-visual-number">
                  {project.number}
                </span>

                <div className="project-graphic">
                  <span className="graphic-bracket">{'{'}</span>
                  <span className="graphic-code">&lt;/&gt;</span>
                  <span className="graphic-bracket">{'}'}</span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-details">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                    >
                      ↗
                    </a>
                  )}
                </div>

                <p>{project.description}</p>

                <div className="tag-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    {project.linkText} <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Learning */}
      <section className="learning-section">
        <div className="learning-content">
          <span className="section-number">05 / WHAT'S NEXT</span>

          <h2>
            Always learning.
            <br />
            <span>Always evolving.</span>
          </h2>

          <p>
            Currently strengthening my frontend and full-stack
            development skills through TypeScript, React, Node.js,
            and Next.js.
          </p>

          <div className="learning-tags">
            <span>TypeScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Next.js</span>
          </div>
        </div>

        <div className="learning-decoration">
          <div className="learning-circle circle-one" />
          <div className="learning-circle circle-two" />
          <span>01</span>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span className="section-number">06 / GET IN TOUCH</span>
          <span className="section-line" />
        </div>

        <div className="contact-content">
          <p className="contact-overline">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's create something
            <br />
            <span>meaningful together.</span>
          </h2>

          <p>
            I'm always interested in connecting with people,
            discussing ideas, and exploring opportunities
            to build something useful.
          </p>

          <a
            href="mailto:shubham.gautam616@gmail.com"
            className="primary-button contact-button"
          >
            Say Hello <span>↗</span>
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/sgshubham616"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/shubham-gautam-07a532270/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:shubham.gautam616@gmail.com">
              Email ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          shubham<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Shubham Gautam.
          Built with React.
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>

    </main>
  )
}

export default App
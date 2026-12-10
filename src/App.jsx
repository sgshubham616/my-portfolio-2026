
import './App.css'

function App() {
  const skills = [
    'Flutter',
    'Dart',
    'C#',
    '.NET',
    'JavaScript',
    'React',
    'Git',
    'REST APIs',
  ]

  return (
    <main className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          shubham<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            SOFTWARE DEVELOPER
          </div>

          <p className="greeting">Hello, I'm</p>

          <h1>
            Shubham
            <br />
            <span>Gautam.</span>
          </h1>

          <h2>
            Electrical Engineer & Software Developer
          </h2>

          <p className="hero-description">
            I build digital experiences and practical software
            solutions through mobile, backend and modern web
            technologies. Always learning, building and exploring
            what's next.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Profile Card */}
        <div className="hero-visual">
          <div className="profile-card">

            <div className="card-top">
              <span>DEVELOPER PROFILE</span>
              <span className="card-dot">● ● ●</span>
            </div>

            <div className="profile-avatar">
              SG
            </div>

            <h3>Shubham Gautam</h3>
            <p>Software Developer</p>

            <div className="card-divider"></div>

            <div className="profile-info">
              <span>BACKGROUND</span>
              <strong>Electrical Engineering</strong>
            </div>

            <div className="profile-info">
              <span>FOCUS</span>
              <strong>Mobile & Backend Development</strong>
            </div>

            <div className="profile-info">
              <span>CURRENTLY EXPLORING</span>
              <strong>React & Full-Stack Development</strong>
            </div>

            <div className="code-decoration">
              {'<'} buildSomethingGreat /{'>'}
            </div>

          </div>

          <div className="floating-tag">
            <span>✦</span> Always Learning
          </div>
        </div>

      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <p className="section-label">MY TECH STACK</p>

        <div className="skills-list">
          {skills.map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <p className="section-label">A LITTLE ABOUT ME</p>
        <h2>Engineering ideas into digital solutions.</h2>
        <p>
          With a background in Electrical Engineering and
          experience with software development technologies,
          I enjoy creating useful applications and exploring
          new ways to solve real-world problems.
        </p>
      </section>

      {/* Projects Placeholder */}
      <section className="projects-section" id="projects">
        <p className="section-label">SELECTED WORK</p>
        <h2>Projects coming soon.</h2>
        <p>
          I'm working on showcasing my development journey here.
        </p>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <p className="section-label">GET IN TOUCH</p>
        <h2>Have an idea? Let's build something.</h2>
        <a href="mailto:your-email@example.com" className="primary-button">
          Send Me an Email ↗
        </a>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Shubham Gautam. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </main>
  )
}

export default App

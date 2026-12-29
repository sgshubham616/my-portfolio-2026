
import { Link } from 'react-router-dom'

function Home() {
  const skills = [
    'Flutter',
    'Dart',
    'C#',
    '.NET',
    'JavaScript',
    'React',
    'REST APIs',
    'Git',
  ]

  const projects = [
    {
      number: '01',
      image: '/project-1.png',
      name: 'Personal Portfolio',
      category: 'Web Development',
      description:
        'A personal website to showcase my background, technical skills, experience and projects.',
      status: 'In progress',
    },
    {
      number: '02',
      image: '/project-2.png',
      name: 'Task Manager',
      category: 'Frontend Development',
      description:
        'A task management application built while learning React, with a focus on components and state management.',
      status: 'Learning project',
    },
    {
      number: '03',
      image: '/project-3.png',
      name: 'Tokma',
      category: 'Mobile Development',
      description:
        'Hands-on exposure to Flutter mobile development and product testing in a service marketplace application.',
      status: 'Work experience',
    },
  ]

  return (
    <main>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div>
            <p className="section-label">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Shubham Gautam.</span>
            </h1>

            <h2 className="hero-subtitle">
              Electrical Engineer & Software Developer
            </h2>

            <p>
              I enjoy turning ideas into practical digital solutions.
              My background in electrical engineering led me into software
              development, where I've worked with Flutter and .NET and am
              currently exploring modern frontend technologies.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="button">
                View My Work
              </Link>

              <Link to="/contact" className="button button-outline">
                Get In Touch
              </Link>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/sgshubham616"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/shubham-gautam616/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-placeholder">
              <span>SG.</span>
              <small>BUILDING • LEARNING • CREATING</small>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container about-section">
          <div className="hero-image">
  <img src="/profile.jpg" alt="Shubham Gautam" />
</div>

          <div className="about-content">
            <p className="section-label">A LITTLE ABOUT ME</p>
            <h2 className="section-title">
              Engineering thinking, software solutions.
            </h2>

            <p>
              I'm an Electrical Engineering graduate with a growing focus
              on software development. I enjoy understanding how things
              work, solving problems and building applications that are
              useful in everyday life.
            </p>

            <p>
              I've gained practical exposure to Flutter mobile development
              and product testing, along with experience in .NET backend
              web application development. I'm now developing my frontend
              skills and working towards becoming a well-rounded
              full-stack developer.
            </p>

            <Link to="/about" className="button">
              More About Me
            </Link>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section skills-section">
        <div className="container">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-description">
            Technologies I've worked with or am currently learning.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>

          <div className="section-link">
            <Link to="/about">Explore my skills →</Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="container">
          <p className="section-label">SOME OF MY WORK</p>
          <h2 className="section-title">Selected Projects & Work</h2>
          <p className="section-description">
            A selection of personal learning projects and practical
            development experience.
          </p>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image project-placeholder">
                   <img
  src={project.image}
  alt={`${project.title} project preview`}
/>
                </div>

                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className="project-status">{project.status}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="section-link">
            <Link to="/projects">View all projects →</Link>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section learning-section">
        <div className="container">
          <p className="section-label">MY JOURNEY</p>
          <h2 className="section-title">Experience & Learning</h2>

          <div className="experience-item">
            <p className="experience-type">Mobile Development</p>
            <h3>Tokma</h3>
            <p>
              Practical exposure to Flutter mobile development and
              product testing, working with application features and
              development workflows.
            </p>
          </div>

          <div className="experience-item">
            <p className="experience-type">Backend Development</p>
            <h3>.NET Web Application Internship</h3>
            <p>
              Gained experience with backend web application development
              and the fundamentals of building software using the .NET
              ecosystem.
            </p>
          </div>

          <div className="section-link">
            <Link to="/experience">Explore my experience →</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact-section">
        <div className="container">
          <p className="section-label">HAVE A PROJECT IN MIND?</p>
          <h2 className="section-title">
            Let's build something useful together.
          </h2>
          <p>
            I'm open to connecting with developers, exploring opportunities
            and working on interesting software projects.
          </p>
          <Link to="/contact" className="button">
            Contact Me
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home

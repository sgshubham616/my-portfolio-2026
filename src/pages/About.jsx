
import { Link } from 'react-router-dom'

function About() {
  const skills = [
    {
      category: 'Mobile Development',
      items: ['Flutter', 'Dart'],
    },
    {
      category: 'Backend Development',
      items: ['C#', '.NET', 'REST APIs'],
    },
    {
      category: 'Frontend Development',
      items: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
  ]

  return (
    <main className="inner-page">
      <div className="container">

        {/* Page heading */}
        <div className="inner-page-header">
          <p className="section-label">GET TO KNOW ME</p>
          <h1 className="section-title">About Me</h1>
          <p className="section-description">
            My background, interests and journey into software development.
          </p>
        </div>

        {/* Introduction */}
        <section className="about-section">
          <div className="about-image">
  <img src="/profile.jpg" alt="Shubham Gautam" />
</div>

          <div className="about-content">
            <p className="section-label">A LITTLE INTRODUCTION</p>

            <h2 className="section-title">
              From Engineering to Software Development
            </h2>

            <p>
              I have an academic background in Electrical Engineering
              and a growing interest in software development. My curiosity
              about technology gradually led me towards building
              applications and understanding how software works behind
              the scenes.
            </p>

            <p>
              I've gained practical exposure to Flutter mobile
              development, product testing and .NET backend web
              application development.
            </p>

            <p>
              At the moment, I'm focusing on improving my frontend
              development skills, learning React and TypeScript, and
              exploring the wider JavaScript ecosystem.
            </p>

            <Link to="/contact" className="button">
              Get In Touch
            </Link>
          </div>
        </section>

        {/* Skills */}
        <section className="about-skills">
          <div className="section-heading">
            <p className="section-label">MY TOOLKIT</p>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-description">
              Technologies I've worked with and tools I'm exploring
              as I continue developing as a software developer.
            </p>
          </div>

          <div className="about-skill-grid">
            {skills.map((group) => (
              <div className="about-skill-card" key={group.category}>
                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="education-section">
          <p className="section-label">ACADEMIC BACKGROUND</p>
          <h2 className="section-title">Education</h2>

          <div className="experience-item">
            <h3>Electrical Engineering</h3>
            <p>Academic Background</p>
            <p>
              An engineering foundation that developed my analytical
              thinking, problem-solving approach and interest in
              technology.
            </p>
          </div>
        </section>

        {/* Current focus */}
        <section className="about-focus">
          <p className="section-label">WHAT'S NEXT</p>
          <h2 className="section-title">Currently Learning</h2>

          <p>
            I'm working towards becoming a stronger full-stack developer.
            My current learning path includes:
          </p>

          <div className="learning-tags">
            <span>TypeScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Next.js</span>
          </div>
        </section>

      </div>
    </main>
  )
}

export default About

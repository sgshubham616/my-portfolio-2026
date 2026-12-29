
function Experience() {
  const experiences = [
    {
      number: '01',
      type: 'Mobile Development',
      title: 'Flutter Development & Product Testing',
      company: 'Tokma',
      description:
        'Gained practical exposure to Flutter mobile application development and product testing within an active product environment.',
      responsibilities: [
        'Worked with Flutter and Dart for mobile application development.',
        'Gained exposure to application workflows and feature implementation.',
        'Participated in product testing and identifying application issues.',
        'Used Jira to follow tasks and track reported issues.',
      ],
      technologies: ['Flutter', 'Dart', 'REST APIs', 'Jira'],
    },
    {
      number: '02',
      type: 'Backend Development',
      title: '.NET Backend Web Application Internship',
      company: 'Internship Experience',
      description:
        'Developed practical understanding of backend web application development and the .NET ecosystem.',
      responsibilities: [
        'Learned backend application development concepts.',
        'Worked with C# and the .NET ecosystem.',
        'Explored API-based application communication.',
      ],
      technologies: ['C#', '.NET', 'REST APIs'],
    },
  ]

  return (
    <main className="inner-page">
      <div className="container">

        <div className="inner-page-header">
          <p className="section-label">MY PROFESSIONAL JOURNEY</p>
          <h1 className="section-title">Experience</h1>
          <p className="section-description">
            My practical exposure to software development, application
            workflows and working with technology teams.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((experience) => (
            <article
              className="timeline-item"
              key={experience.number}
            >
              <div className="timeline-number">
                {experience.number}
              </div>

              <div className="timeline-content">
                <p className="section-label">{experience.type}</p>

                <h2>{experience.title}</h2>

                <h3>{experience.company}</h3>

                <p className="timeline-description">
                  {experience.description}
                </p>

                <h4>Areas of Experience</h4>

                <ul>
                  {experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="experience-note">
          <p className="section-label">CONTINUOUS DEVELOPMENT</p>
          <h2 className="section-title">
            Always learning, always building.
          </h2>
          <p>
            I'm continuing to improve my development skills through
            hands-on practice, personal projects and exploring modern
            technologies.
          </p>
        </section>

      </div>
    </main>
  )
}

export default Experience

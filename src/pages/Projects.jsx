
import { useState } from 'react'


function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = [
    'All',
    'Web Development',
    'Mobile Development',
    'Learning Projects',
  ]

  const projects = [
    {
      id: 1,
      image: '/project-1.png',
      number: '01',
      title: 'Personal Portfolio',
      category: 'Web Development',
      description:
        'A personal portfolio website built with React to showcase my skills, background and development journey.',
      technologies: ['React', 'JavaScript', 'CSS'],
      status: 'In Progress',
    },
    {
      id: 2,
      image: '/project-2.png',
      number: '02',
      title: 'Task Manager',
      category: 'Learning Projects',
      description:
        'A task management application created while learning React, focusing on components, state management and user interactions.',
      technologies: ['React', 'JavaScript', 'CSS'],
      status: 'Learning Project',
    },
    {
      id: 3,
      image: '/project-3.png',
      number: '03',
      title: 'Tokma',
      category: 'Mobile Development',
      description:
        'Practical exposure to Flutter mobile application development and product testing as part of a real product workflow.',
      technologies: ['Flutter', 'Dart', 'REST APIs'],
      status: 'Work Experience',
    },
  ]

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        )

  return (
    <main className="inner-page">
      <div className="container">
        <div className="inner-page-header">
          <p className="section-label">MY WORK</p>
          <h1 className="section-title">Projects & Portfolio</h1>
          <p className="section-description">
            A collection of projects, learning experiences and practical
            work that reflect my journey in software development.
          </p>
        </div>

        {/* Category filters */}
        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-button ${
                activeFilter === filter ? 'active' : ''
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project gallery */}
        <div className="project-list">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-image">
                <img
  src={project.image}
  alt={`${project.title} project preview`}
/>
              </div>

              <div className="project-info">
                <p className="section-label">{project.category}</p>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <p className="project-status">
                  {project.status}
                </p>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p>No projects found in this category.</p>
        )}
      </div>
    </main>
  )
}

export default Projects

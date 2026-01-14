import React from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const projects = [
    { title: 'Project Alpha', image: '/s4.jpg', description: 'A real project.' },
    { title: 'Project Beta', image: '/s5.jpg', description: 'Another project.' }
  ]

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  )
}

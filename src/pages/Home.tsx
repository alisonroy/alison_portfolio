import React from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const projects = [
    { title: 'Project 1', image: '/s1.jpg', description: 'Short description' },
    { title: 'Project 2', image: '/s2.jpg', description: 'Short description' },
    { title: 'Project 3', image: '/s3.jpg', description: 'Short description' }
  ]

  return (
    <section>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Hi, I’m Alison — Frontend Developer</h1>
          <p className="text-lg text-slate-700">
            I build accessible, performant web experiences. Explore my projects and get in touch.
          </p>
          <div className="mt-6 space-x-3">
            <a href="/Alison_Resume.pdf" className="px-4 py-2 bg-teal-500 text-white rounded">Resume</a>
            <a href="/projects" className="px-4 py-2 border rounded">Projects</a>
          </div>
        </div>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}

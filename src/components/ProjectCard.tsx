import React from 'react'

type Props = {
  title: string
  description?: string
  image?: string
  href?: string
}

export default function ProjectCard({ title, description, image, href }: Props) {
  return (
    <article className="border rounded-md overflow-hidden shadow-sm hover:shadow-lg transition">
      {image && <img src={image} alt={title} className="w-full h-48 object-cover" />}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        {description && <p className="text-sm text-slate-600 mt-2">{description}</p>}
        {href && (
          <a href={href} className="inline-block mt-3 text-teal-600">
            View project →
          </a>
        )}
      </div>
    </article>
  )
}

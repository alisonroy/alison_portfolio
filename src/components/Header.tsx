import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold flex items-center">
          <img src="/logo.png" alt="logo" className="h-8 inline-block mr-2" />
          Alison Roy
        </Link>
        <nav className="space-x-4">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-teal-600' : '')}>
            Home
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'text-teal-600' : '')}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'text-teal-600' : '')}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

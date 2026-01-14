import React from 'react'

export default function Contact() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <p className="mb-4">You can reach me via email: <a href="mailto:hello@alisonroy.dev" className="text-teal-600">hello@alisonroy.dev</a></p>
      <form className="max-w-xl">
        <label className="block mb-2">Name
          <input className="w-full border p-2 mt-1" placeholder="Your name" />
        </label>
        <label className="block mb-2">Email
          <input className="w-full border p-2 mt-1" placeholder="you@example.com" />
        </label>
        <label className="block mb-2">Message
          <textarea className="w-full border p-2 mt-1" rows={6} placeholder="Message" />
        </label>
        <button type="submit" className="mt-2 px-4 py-2 bg-teal-500 text-white rounded">Send</button>
      </form>
    </section>
  )
}

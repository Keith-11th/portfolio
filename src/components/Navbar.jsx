import { useEffect, useState } from 'react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const linkClass = (href) =>
    active === href.slice(1)
      ? 'text-blue-400'
      : 'text-gray-300 hover:text-blue-400'

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold text-white">
          Portfolio<span className="text-blue-500">.</span>
        </a>

        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`transition-colors ${linkClass(link.href)}`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-200 text-2xl px-2"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '\u2715' : '\u2630'}
        </button>
      </div>

      {open && (
        <ul className="md:hidden px-6 pb-4 space-y-3 border-t border-white/10 bg-gray-900">
          {links.map((link) => (
            <li key={link.name} className="pt-3">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block transition-colors ${linkClass(link.href)}`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar

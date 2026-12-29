
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' },
    { name: 'Card', path: '/card'},
  ]

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        Shubham<span>.</span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={menuOpen ? 'nav-open' : ''}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={closeMenu}
          >
            {item.name}
          </NavLink>
        ))}

        <a
          href="https://github.com/sgshubham616"
          target="_blank"
          rel="noreferrer"
          className="nav-github"
          onClick={closeMenu}
        >
          GitHub ↗
        </a>
      </nav>
    </header>
  )
}

export default Navbar

import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="navigation">
      <Link to="/" className="logo">
        stillpondeast.com
      </Link>
      <div className="nav-links">
        <Link
          to="/new-work"
          className={location.pathname === '/new-work' ? 'active' : ''}
        >
          New Work
        </Link>
        <Link
          to="/about"
          className={location.pathname === '/about' ? 'active' : ''}
        >
          About
        </Link>
        <Link
          to="/contact"
          className={location.pathname === '/contact' ? 'active' : ''}
        >
          Contact
        </Link>
      </div>
    </nav>
  )
}

export default Navigation

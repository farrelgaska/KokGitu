import { Link, NavLink } from 'react-router-dom'
import SoundToggle from '../common/SoundToggle.jsx'

function Navbar({ isSoundEnabled, onSoundToggle }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <Link className="brand-lockup" to="/" aria-label="KokGitu - Home">
          <span className="brand-mark" aria-hidden="true">
            <img
              className="brand-mark__logo"
              src="/brand/kokgitu-kg-logo.png"
              alt=""
            />
          </span>
          <span className="brand-name">KokGitu</span>
        </Link>

        <div className="nav-actions">
          <div className="nav-links" aria-label="Halaman">
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              to="/"
              end
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              to="/history"
            >
              History
            </NavLink>
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              to="/about"
            >
              About
            </NavLink>
          </div>
          <SoundToggle
            isSoundEnabled={isSoundEnabled}
            onToggle={onSoundToggle}
          />
        </div>
      </nav>
    </header>
  )
}

export default Navbar

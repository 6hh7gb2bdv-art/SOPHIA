import { NavLink, Outlet } from 'react-router-dom'

const navigation = [
  { to: '/', label: 'Accueil', short: 'Accueil', end: true },
  { to: '/academy', label: 'Académie', short: 'Académie' },
  { to: '/palaces', label: 'Mes palais', short: 'Palais' },
  { to: '/systems', label: 'Atelier des systèmes', short: 'Systèmes' },
  { to: '/training', label: 'Entraînement', short: 'Entraîner' },
  { to: '/library', label: 'Révisions / Bibliothèque', short: 'Révisions' },
]

export default function AppShell() {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navigation principale">
        <NavLink className="brand" to="/" aria-label="SOPHIA — Accueil">
          <span className="brand-mark">S</span>
          <span>SOPHIA</span>
        </NavLink>
        <p className="sidebar-caption">ESPACE DE MÉMOIRE</p>
        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' is-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <NavLink className="settings-link" to="/settings">
          Réglages
        </NavLink>
      </aside>
      <main className="main-area">
        <header className="mobile-header">
          <NavLink className="brand" to="/">
            <span className="brand-mark">S</span>
            <span>SOPHIA</span>
          </NavLink>
        </header>
        <Outlet />
      </main>
      <nav className="mobile-nav" aria-label="Navigation mobile">
        {navigation.slice(0, 5).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `mobile-nav-link${isActive ? ' is-active' : ''}`
            }
          >
            {item.short}
          </NavLink>
        ))}
        <NavLink
          to="/library"
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
        >
          Plus
        </NavLink>
      </nav>
    </div>
  )
}

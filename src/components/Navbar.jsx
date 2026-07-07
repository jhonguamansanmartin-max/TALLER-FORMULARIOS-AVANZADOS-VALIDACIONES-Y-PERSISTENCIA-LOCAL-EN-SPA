import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">Tienda Videojuegos</span>
      <div className="navbar-links">
        <NavLink to="/" end>Inventario</NavLink>
        <NavLink to="/nuevo">Nuevo Juego</NavLink>
      </div>
    </nav>
  )
}

export default Navbar

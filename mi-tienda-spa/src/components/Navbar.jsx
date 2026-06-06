import { NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function Navbar() {
  const { favorites } = useFavorites()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="logo">
          MiTienda
        </NavLink>
        <div className="nav-links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/catalog">Catálogo</NavLink>
          <NavLink to="/favorites">
            Favoritos
            {favorites.length > 0 && (
              <span className="favorite-badge">{favorites.length}</span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
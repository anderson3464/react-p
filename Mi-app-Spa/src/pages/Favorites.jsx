import { useFavorites } from '../context/FavoritesContext'
import ProductCard from '../components/ProductCard'
import { Link } from 'react-router-dom'

function Favorites() {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <p>No tienes productos favoritos aún</p>
        <Link to="/catalog" className="btn">
          Explorar Catálogo
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Mis Productos Favoritos</h1>
      <div className="products-grid">
        {favorites.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Favorites
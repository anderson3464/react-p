import { useFavorites } from '../context/FavoritesContext'

function ProductCard({ product }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()

  const handleFavoriteClick = () => {
    if (isFavorite(product.id)) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <button
          onClick={handleFavoriteClick}
          className={`favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
        >
          {isFavorite(product.id) ? '❤️ Eliminar de favoritos' : '🤍 Agregar a favoritos'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
import { useState } from 'react'
import ProductCard from '../components/ProductCard'

const products = [
  { id: 1, name: 'Laptop Pro', price: 999, image: 'https://picsum.photos/id/0/300/200' },
  { id: 2, name: 'Smartphone X', price: 699, image: 'https://picsum.photos/id/1/300/200' },
  { id: 3, name: 'Auriculares Bluetooth', price: 89, image: 'https://picsum.photos/id/2/300/200' },
  { id: 4, name: 'Smartwatch', price: 199, image: 'https://picsum.photos/id/3/300/200' },
  { id: 5, name: 'Tablet Ultra', price: 399, image: 'https://picsum.photos/id/4/300/200' },
  { id: 6, name: 'Cámara Digital', price: 499, image: 'https://picsum.photos/id/5/300/200' },
]

function Catalog() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <h1>Catálogo de Productos</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron productos</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Catalog
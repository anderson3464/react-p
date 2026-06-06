import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="hero">
      <h1>Bienvenido a MiTienda</h1>
      <p>Descubre los mejores productos al mejor precio</p>
      <Link to="/catalog" className="btn">
        Ver Catálogo
      </Link>
    </div>
  )
}

export default Home
import { Link } from 'react-router-dom'

function PaginaNoEncontrada() {
  return (
    <div className="pagina-404">
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Link to="/">Volver al Inventario</Link>
    </div>
  )
}

export default PaginaNoEncontrada

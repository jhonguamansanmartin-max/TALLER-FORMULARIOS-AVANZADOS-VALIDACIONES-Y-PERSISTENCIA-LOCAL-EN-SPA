import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AlertaNotificacion from './AlertaNotificacion'

function TablaVideojuegos({ juegos = [], onEliminar }) {
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)

  function handleEliminar(id) {
    onEliminar(id)
    setToast('Videojuego eliminado correctamente')
  }

  return (
    <div>
      {toast && (
        <AlertaNotificacion
          mensaje={toast}
          onClose={() => setToast(null)}
        />
      )}
      <h2 style={{ marginBottom: '1rem' }}>Inventario de Videojuegos</h2>
      <table className="tabla">
        <thead>
          <tr>
            <th>Titulo</th>
            <th>Genero</th>
            <th>Plataforma</th>
            <th>Precio</th>
            <th>Calificacion</th>
            <th>Disponible</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {juegos.map(juego => (
            <tr key={juego.id}>
              <td>{juego.titulo}</td>
              <td>{juego.genero}</td>
              <td>{juego.plataforma}</td>
              <td>${Number(juego.precio).toFixed(2)}</td>
              <td>{juego.calificacion ? `${juego.calificacion}/100` : '-'}</td>
              <td>{juego.disponible ? 'Si' : 'No'}</td>
              <td>
                <button
                  className="btn-editar"
                  onClick={() => navigate(`/editar/${juego.id}`, { state: { juego } })}
                >
                  Editar
                </button>
                <button
                  className="btn-eliminar"
                  onClick={() => handleEliminar(juego.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaVideojuegos

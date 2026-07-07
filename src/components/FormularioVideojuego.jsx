import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import AlertaNotificacion from './AlertaNotificacion'
import './FormularioVideojuego.css'

const ESTADO_INICIAL = {
  titulo: '',
  genero: 'Accion',
  plataforma: 'PS5',
  precio: '',
  disponible: false,
  fechaLanzamiento: '',
  sinopsis: '',
  calificacion: '',
}

function FormularioVideojuego({ onAgregar, onEditar }) {
  const navigate = useNavigate()
  const location = useLocation()
  const juegoEditar = location.state?.juego

  const [formulario, setFormulario] = useState(juegoEditar ?? ESTADO_INICIAL)
  const [errores, setErrores] = useState({})
  const [toast, setToast] = useState(null)

  useEffect(() => {
    setFormulario(location.state?.juego ?? ESTADO_INICIAL)
    setErrores({})
  }, [location.key])

  function validarFormulario() {
    const e = {}
    if (!formulario.titulo.trim())
      e.titulo = 'El titulo no puede estar vacio ni contener solo espacios'
    if (!formulario.sinopsis || formulario.sinopsis.trim().length < 10)
      e.sinopsis = 'La sinopsis debe tener al menos 10 caracteres'
    if (formulario.sinopsis && formulario.sinopsis.length > 250)
      e.sinopsis = 'La sinopsis no puede superar 250 caracteres'
    const cal = Number(formulario.calificacion)
    if (!formulario.calificacion || cal < 1 || cal > 100)
      e.calificacion = 'La calificacion debe estar entre 1 y 100'
    const hoy = new Date().toISOString().split('T')[0]
    if (!formulario.fechaLanzamiento)
      e.fechaLanzamiento = 'La fecha de lanzamiento es obligatoria'
    else if (formulario.fechaLanzamiento > hoy)
      e.fechaLanzamiento = 'La fecha no puede ser posterior a hoy'
    return e
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setFormulario(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const erroresActivos = validarFormulario()
    if (Object.keys(erroresActivos).length > 0) {
      setErrores(erroresActivos)
      return
    }
    setErrores({})
    const juegoFinal = {
      ...formulario,
      precio: Number(formulario.precio),
      calificacion: Number(formulario.calificacion),
    }
    if (juegoEditar && onEditar) {
      onEditar(juegoFinal)
      setToast('Videojuego editado con exito')
    } else if (onAgregar) {
      onAgregar(juegoFinal)
      setToast('Videojuego registrado con exito')
    }
  }

  return (
    <div className="formulario-pagina">
      {toast && (
        <AlertaNotificacion
          mensaje={toast}
          onClose={() => navigate('/')}
        />
      )}
      <h2 className="formulario-titulo">
        {juegoEditar ? 'Editar Videojuego' : 'Registrar Videojuego'}
      </h2>
      <form onSubmit={handleSubmit} className="formulario">

        <div className="campo">
          <label htmlFor="titulo">Titulo</label>
          <input
            id="titulo"
            type="text"
            name="titulo"
            value={formulario.titulo}
            onChange={handleChange}
            className={errores.titulo ? 'input-error' : ''}
            placeholder="Nombre del videojuego"
          />
          {errores.titulo && <span className="error-mensaje">{errores.titulo}</span>}
        </div>

        <div className="campo">
          <label htmlFor="genero">Genero</label>
          <select id="genero" name="genero" value={formulario.genero} onChange={handleChange}>
            <option value="Accion">Accion</option>
            <option value="RPG">RPG</option>
            <option value="Deportes">Deportes</option>
            <option value="Estrategia">Estrategia</option>
            <option value="Aventura">Aventura</option>
          </select>
        </div>

        <div className="campo">
          <label htmlFor="plataforma">Plataforma</label>
          <select id="plataforma" name="plataforma" value={formulario.plataforma} onChange={handleChange}>
            <option value="PS5">PS5</option>
            <option value="Xbox">Xbox</option>
            <option value="PC">PC</option>
            <option value="Switch">Switch</option>
          </select>
        </div>

        <div className="campo">
          <label htmlFor="precio">Precio ($)</label>
          <input
            id="precio"
            type="number"
            name="precio"
            value={formulario.precio}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>

        <div className="campo">
          <label htmlFor="fechaLanzamiento">Fecha de Lanzamiento</label>
          <input
            id="fechaLanzamiento"
            type="date"
            name="fechaLanzamiento"
            value={formulario.fechaLanzamiento}
            onChange={handleChange}
            max={new Date().toISOString().split('T')[0]}
            className={errores.fechaLanzamiento ? 'input-error' : ''}
          />
          {errores.fechaLanzamiento && <span className="error-mensaje">{errores.fechaLanzamiento}</span>}
        </div>

        <div className="campo">
          <label htmlFor="sinopsis">Sinopsis / Descripcion</label>
          <textarea
            id="sinopsis"
            name="sinopsis"
            value={formulario.sinopsis}
            onChange={handleChange}
            className={errores.sinopsis ? 'input-error' : ''}
            placeholder="Minimo 10 caracteres, maximo 250..."
            rows={3}
            maxLength={250}
          />
          <span className="contador-chars">{formulario.sinopsis.length}/250</span>
          {errores.sinopsis && <span className="error-mensaje">{errores.sinopsis}</span>}
        </div>

        <div className="campo">
          <label htmlFor="calificacion">Calificacion de la Critica (1-100)</label>
          <input
            id="calificacion"
            type="number"
            name="calificacion"
            value={formulario.calificacion}
            onChange={handleChange}
            min="1"
            max="100"
            className={errores.calificacion ? 'input-error' : ''}
            placeholder="Ej: 85"
          />
          {errores.calificacion && <span className="error-mensaje">{errores.calificacion}</span>}
        </div>

        <label className="label-checkbox">
          <input
            type="checkbox"
            name="disponible"
            checked={formulario.disponible}
            onChange={handleChange}
          />
          Disponible
        </label>

        <div className="formulario-botones">
          <button type="submit">
            {juegoEditar ? 'Guardar Cambios' : 'Registrar'}
          </button>
          <button type="button" onClick={() => navigate('/')}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}

export default FormularioVideojuego

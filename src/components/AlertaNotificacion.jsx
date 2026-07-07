import { useEffect } from 'react'
import './AlertaNotificacion.css'

function AlertaNotificacion({ mensaje, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="alerta-notificacion">
      <span className="alerta-icono">&#10003;</span>
      <span className="alerta-texto">{mensaje}</span>
    </div>
  )
}

export default AlertaNotificacion

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import TablaVideojuegos from './components/TablaVideojuegos'
import FormularioVideojuego from './components/FormularioVideojuego'
import PaginaNoEncontrada from './components/PaginaNoEncontrada'
import './App.css'

const JUEGOS_INICIALES = [
  { id: 1, titulo: 'The Last of Us Part II', genero: 'Aventura', plataforma: 'PS5', precio: 59.99, disponible: true, fechaLanzamiento: '2020-06-19', sinopsis: 'Accion y sigilo en un mundo post-apocaliptico devastado.', calificacion: 93 },
  { id: 2, titulo: 'Halo Infinite', genero: 'Accion', plataforma: 'Xbox', precio: 49.99, disponible: true, fechaLanzamiento: '2021-12-08', sinopsis: 'El Jefe Maestro regresa en una nueva aventura espacial epica.', calificacion: 87 },
  { id: 3, titulo: 'Elden Ring', genero: 'RPG', plataforma: 'PC', precio: 54.99, disponible: false, fechaLanzamiento: '2022-02-25', sinopsis: 'RPG de mundo abierto creado junto a George R.R. Martin.', calificacion: 96 },
  { id: 4, titulo: 'Mario Kart 8', genero: 'Deportes', plataforma: 'Switch', precio: 44.99, disponible: true, fechaLanzamiento: '2014-05-30', sinopsis: 'Carreras frenéticas con los personajes clasicos de Nintendo.', calificacion: 92 },
]

function App() {
  const [videojuegos, setVideojuegos] = useState(() => {
    const datosGuardados = localStorage.getItem('lista_videojuegos')
    return datosGuardados ? JSON.parse(datosGuardados) : JUEGOS_INICIALES
  })

  useEffect(() => {
    localStorage.setItem('lista_videojuegos', JSON.stringify(videojuegos))
  }, [videojuegos])

  function agregar(juego) {
    setVideojuegos(prev => [...prev, { ...juego, id: Date.now() }])
  }

  function eliminar(id) {
    setVideojuegos(prev => prev.filter(j => j.id !== id))
  }

  function editar(juegoActualizado) {
    setVideojuegos(prev => prev.map(j => j.id === juegoActualizado.id ? juegoActualizado : j))
  }

  return (
    <BrowserRouter>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route
            path="/"
            element={<TablaVideojuegos juegos={videojuegos} onEliminar={eliminar} />}
          />
          <Route
            path="/nuevo"
            element={<FormularioVideojuego onAgregar={agregar} />}
          />
          <Route
            path="/editar/:id"
            element={<FormularioVideojuego onEditar={editar} />}
          />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App

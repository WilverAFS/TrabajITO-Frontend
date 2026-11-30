import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

import TarjetaPerfil from '../components/TarjetaPerfil'

import {
  PlomeroIcono,
  RayoIcono,
  MartilloIcono,
  LlaveIcono,
  PinturaIcono,
  YunqueIcono,
  GridIcono,
  HojaIcono,
  CopoIcono,
} from '../components/Iconos'

import { listarTrabajadores } from '../services/trabajadoresApi.js'
import { listarOficios } from '../services/catalogosApi.js'

import './Inicio.css'

function iconoOficio(oficio) {
  const nombre = (oficio?.nombre ?? '').toLowerCase()

  if (nombre.includes('plomer')) return <PlomeroIcono />
  if (nombre.includes('electr')) return <RayoIcono />
  if (nombre.includes('carpinter')) return <MartilloIcono />
  if (nombre.includes('herrer')) return <YunqueIcono />
  if (nombre.includes('pintur')) return <PinturaIcono />
  if (nombre.includes('albanil') || nombre.includes('albañil')) return <GridIcono />
  if (nombre.includes('jardiner')) return <HojaIcono />
  if (nombre.includes('refriger')) return <CopoIcono />
  return <LlaveIcono />
}

export default function Inicio() {
  const navigate = useNavigate()

  const [busquedaOficio, setBusquedaOficio] = useState('')
  const [oficios, setOficios] = useState([])
  const [cargandoOficios, setCargandoOficios] = useState(true)
  const [errorOficios, setErrorOficios] = useState('')
  const [destacados, setDestacados] = useState([])
  const [cargandoDestacados, setCargandoDestacados] = useState(true)
  const [errorDestacados, setErrorDestacados] = useState('')

  // Cargar los oficios activos del catálogo
  useEffect(() => {
    const controlador = new AbortController()

    listarOficios({ signal: controlador.signal })
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setOficios(Array.isArray(datos) ? datos : [])
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && !controlador.signal.aborted) {
          setErrorOficios('No se pudieron cargar los oficios disponibles.')
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargandoOficios(false)
        }
      })

    return () => controlador.abort()
  }, [])

  // Cargar los perfiles con mayor puntuación (máximo 6)
  useEffect(() => {
    const controlador = new AbortController()

    listarTrabajadores({
      per_page: 6,
      sort: 'reputacion',
      direction: 'desc',
      signal: controlador.signal,
    })
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setDestacados(Array.isArray(datos) ? datos : [])
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && !controlador.signal.aborted) {
          setErrorDestacados('No se pudieron cargar los perfiles destacados.')
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargandoDestacados(false)
        }
      })

    return () => controlador.abort()
  }, [])

  const buscarTrabajadores = (evento) => {
    evento.preventDefault()
    const termino = busquedaOficio.trim()
    navigate(
      termino
        ? `/catalogo?buscar=${encodeURIComponent(termino)}`
        : '/catalogo',
    )
  }

  const moverCarrusel = (direccion) => {
    const carrusel = document.getElementById('carrusel-oficios')
    if (!carrusel) return
    carrusel.scrollBy({ left: direccion * 360, behavior: 'smooth' })
  }


  return (
    <div className="in-pagina">
      <main className="in-contenido-principal">
        {/* Buscador */}
        <section className="in-buscador-seccion">
          <div className="in-buscador-contenedor">
            <label htmlFor="inicio-busqueda">
              ¿Qué necesitas resolver hoy?
            </label>

            <form className="in-buscador" onSubmit={buscarTrabajadores}>
              <div
                className="in-buscador-input"
                onClick={(evento) => {
                  if (evento.target.tagName !== 'INPUT') {
                    document.getElementById('inicio-busqueda')?.focus()
                  }
                }}
              >
                <span className="in-circulo-vacio"></span>

                <div>
                  <small>TIPO DE OFICIO</small>
                  <input
                    id="inicio-busqueda"
                    type="search"
                    maxLength={150}
                    placeholder="Escribe un oficio o servicio"
                    value={busquedaOficio}
                    onChange={(evento) => setBusquedaOficio(evento.target.value)}
                  />
                </div>
              </div>

              <button type="submit">Buscar trabajadores</button>
            </form>
          </div>
        </section>

        {/* Catálogo de oficios */}
        <section id="catalogo" className="in-seccion-catalogo">
          <div className="in-seccion-header">
            <h2>Oficios disponibles</h2>

            <div className="in-carrusel-controles">
              <button
                type="button"
                className="in-carrusel-boton"
                aria-label="Ver oficios anteriores"
                onClick={() => moverCarrusel(-1)}
              >
                ‹
              </button>
              <button
                type="button"
                className="in-carrusel-boton"
                aria-label="Ver más oficios"
                onClick={() => moverCarrusel(1)}
              >
                ›
              </button>
            </div>
          </div>

          {errorOficios ? (
            <p role="alert" style={{ textAlign: 'center', margin: '40px 0' }}>
              {errorOficios}
            </p>
          ) : cargandoOficios ? (
            <p style={{ textAlign: 'center', margin: '40px 0' }}>
              Cargando oficios...
            </p>
          ) : oficios.length === 0 ? (
            <p style={{ textAlign: 'center', margin: '40px 0' }}>
              Aún no hay oficios disponibles.
            </p>
          ) : (
            <div id="carrusel-oficios" className="in-carrusel-oficios">
              {oficios.map((oficio) => (
                <button
                  key={oficio.id_oficio}
                  type="button"
                  className="in-tarjeta-oficio"
                  onClick={() => navigate(`/catalogo?oficio=${oficio.id_oficio}`)}
                >
                  <span className="in-icono-oficio">{iconoOficio(oficio)}</span>
                  <span className="in-oficio-nombre">{oficio.nombre}</span>
                  <span className="in-oficio-desc">{oficio.descripcion}</span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Perfiles destacados */}
        <section className="in-seccion-catalogo">
          <div className="in-seccion-header">
            <h2>Perfiles destacados</h2>

            <button
              type="button"
              onClick={() => navigate('/catalogo')}
              className="in-btn-enlace"
            >
              Ver catálogo →
            </button>
          </div>

          <p className="in-subtitulo">
            Consulta sus especialidades, horarios y reseñas de clientes.
          </p>

          {errorDestacados ? (
            <p role="alert" style={{ textAlign: 'center', margin: '40px 0' }}>
              {errorDestacados}
            </p>
          ) : cargandoDestacados ? (
            <p style={{ textAlign: 'center', margin: '40px 0' }}>
              Cargando profesionales...
            </p>
          ) : destacados.length === 0 ? (
            <p style={{ textAlign: 'center', margin: '40px 0' }}>
              Aún no hay perfiles destacados publicados.
            </p>
          ) : (
            <div className="in-grid-destacados">
              {destacados.map((perfil) => (
                <TarjetaPerfil key={perfil.id_trabajador} perfil={perfil} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

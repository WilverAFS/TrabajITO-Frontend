import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import hero from '../assets/registro-hero-provisional.png'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
import TarjetaPerfil from '../components/TarjetaPerfil.jsx'
import { OFICIOS, PASOS_INICIO } from '../data/contenidoInicio.js'
import { listarTrabajadores } from '../services/trabajadoresApi.js'
import './Presentacion.css'

const iconosOficio = ['♧', 'ϟ', '⚒', '⚒', '▰']

const oficios = OFICIOS.map((oficio, index) => ({
  ...oficio,
  icono: iconosOficio[index],
}))

function Presentacion() {
  const [trabajadores, setTrabajadores] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    listarTrabajadores({
      per_page: 3,
      signal: controlador.signal,
    })
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setTrabajadores(Array.isArray(datos) ? datos : [])
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError' && !controlador.signal.aborted) {
          setError('No se pudieron cargar los perfiles destacados.')
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      })

    return () => controlador.abort()
  }, [])

  return (
    <LayoutAplicacion publico className="inicio">
      <main>
        {/* PRESENTACIÓN PRINCIPAL */}
        <section className="hero-inicio">
          <div className="hero-interior">
            <div className="hero-texto">
              <span className="hero-etiqueta">
                <span aria-hidden="true">⌖</span> Gente de confianza, cerca de ti
              </span>

              <h1>
                Encuentra profesionales
                <span>en Oaxaca.</span>
              </h1>

              <p>
                Explora perfiles, especialidades, portafolio y horarios
                publicados por trabajadores de Oaxaca.
              </p>

              <div className="hero-ventajas">
                <span>✓ &nbsp;Perfiles con especialidades</span>
                <span>✓ &nbsp;Horarios publicados</span>
              </div>
            </div>

            <div className="hero-foto">
              <img
                src={hero}
                alt="Cliente y trabajador conversando sobre un servicio"
              />

              <div className="hero-mensaje">
                <span className="hero-check">✓</span>

                <div>
                  <strong>Tu hogar, en buenas manos</strong>
                  <small>
                    Consulta especialidades y opiniones de clientes
                  </small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OFICIOS Y PERFILES */}
        <section className="seccion-oficios">
          <div className="ancho-contenido">
            <h2>Oficios disponibles</h2>

            <div className="oficios-grid">
              {oficios.map((oficio) => (
                <article className="oficio-card" key={oficio.nombre}>
                  <span className="oficio-icono">{oficio.icono}</span>

                  <h3>{oficio.nombre}</h3>
                  <p>{oficio.descripcion}</p>
                </article>
              ))}
            </div>

            <div className="perfiles-titulo">
              <div>
                <h2>Perfiles destacados</h2>
                <p>
                  Consulta sus especialidades, horarios y reseñas de clientes.
                </p>
              </div>

              <Link to="/catalogo" className="catalogo-texto">
                Ver catálogo&nbsp; →
              </Link>
            </div>

            {error ? (
              <p role="alert" style={{ textAlign: 'center', margin: '32px 0' }}>
                {error}
              </p>
            ) : cargando ? (
              <p style={{ textAlign: 'center', margin: '32px 0' }}>
                Cargando profesionales...
              </p>
            ) : trabajadores.length === 0 ? (
              <p style={{ textAlign: 'center', margin: '32px 0' }}>
                Aún no hay perfiles destacados publicados.
              </p>
            ) : (
              <div className="perfiles-grid">
                {trabajadores.map((perfil) => (
                  <TarjetaPerfil key={perfil.id_trabajador} perfil={perfil} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section className="como-funciona">
          <div className="ancho-contenido">
            <h2>Cómo funciona</h2>

            <p className="como-subtitulo">
              TrabajITO conecta a clientes con trabajadores. Tú consultas
              perfiles, contactas y acuerdas directamente.
            </p>

            <div className="pasos-grid">
              {PASOS_INICIO.map((paso) => (
                <article className="paso" key={paso.numero}>
                  <span>{paso.numero}</span>

                  <div>
                    <h3>{paso.titulo}</h3>
                    <p>{paso.descripcion}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </LayoutAplicacion>
  )
}

export default Presentacion
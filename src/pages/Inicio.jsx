import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'

import Header from '../components/Header'
import Footer from '../components/Footer'
import TarjetaPerfil from '../components/TarjetaPerfil'

import {
  PlomeroIcono,
  RayoIcono,
  MartilloIcono,
  LlaveIcono,
  PinturaIcono,
} from '../components/Iconos'

import { obtenerUsuarioActual } from '../services/authApi.js'
import { listarContrataciones } from '../services/contratacionesApi.js'
import {
  contarNotificacionesNoLeidas,
  listarNotificaciones,
} from '../services/notificacionesApi.js'
import { listarTrabajadores } from '../services/trabajadoresApi.js'
import { OFICIOS } from '../data/contenidoInicio.js'

import './Inicio.css'

export default function Inicio() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState(null)
  const [contrataciones, setContrataciones] = useState([])
  const [totalContrataciones, setTotalContrataciones] = useState(0)
  const [notificaciones, setNotificaciones] = useState([])
  const [noLeidas, setNoLeidas] = useState(0)
  const [cargandoResumen, setCargandoResumen] = useState(true)

  const [busquedaOficio, setBusquedaOficio] = useState('')
  const [destacados, setDestacados] = useState([])
  const [cargandoDestacados, setCargandoDestacados] = useState(true)
  const [errorDestacados, setErrorDestacados] = useState('')

  // Cargar resumen de actividad del usuario autenticado
  useEffect(() => {
    const controlador = new AbortController()
    const opts = { signal: controlador.signal }

    Promise.allSettled([
      obtenerUsuarioActual({ ...opts, notificarSesion: false }),
      listarContrataciones({ pagina: 1, porPagina: 3, ...opts }),
      listarNotificaciones({ pagina: 1, porPagina: 3, ...opts }),
      contarNotificacionesNoLeidas(opts),
    ])
      .then(([resUsuario, resCont, resNotif, resNoLeidas]) => {
        if (controlador.signal.aborted) return

        if (resUsuario.status === 'fulfilled') {
          setUsuario(resUsuario.value ?? null)
        }
        if (resCont.status === 'fulfilled') {
          setContrataciones(
            Array.isArray(resCont.value?.data) ? resCont.value.data : [],
          )
          setTotalContrataciones(
            resCont.value?.meta?.total ?? resCont.value?.data?.length ?? 0,
          )
        }
        if (resNotif.status === 'fulfilled') {
          setNotificaciones(
            Array.isArray(resNotif.value?.data) ? resNotif.value.data : [],
          )
        }
        if (resNoLeidas.status === 'fulfilled') {
          const val = resNoLeidas.value
          setNoLeidas(
            typeof val === 'number'
              ? val
              : Number(val?.no_leidas ?? val?.count ?? val?.total ?? 0),
          )
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargandoResumen(false)
        }
      })

    return () => controlador.abort()
  }, [])

  // Cargar perfiles destacados del catálogo
  useEffect(() => {
    const controlador = new AbortController()

    listarTrabajadores({
      per_page: 3,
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

  const iconosOficio = [
    <PlomeroIcono key="plomeros" />,
    <RayoIcono key="electricistas" />,
    <MartilloIcono key="carpinteros" />,
    <LlaveIcono key="herreros" />,
    <PinturaIcono key="pintores" />,
  ]

  const oficios = OFICIOS.map((oficio, index) => ({
    ...oficio,
    desc: oficio.descripcion,
    icono: iconosOficio[index],
  }))

  const nombreUsuario =
    usuario?.nombre || usuario?.nombre_completo || 'de nuevo'
  const tienePerfil = Boolean(
    usuario?.tiene_perfil_profesional || usuario?.perfil_profesional,
  )
  const perfilHabilitado = Boolean(usuario?.perfil_profesional?.activo)
  const estadoPerfilTexto = !tienePerfil
    ? 'Cuenta de cliente'
    : perfilHabilitado
      ? 'Trabajador habilitado'
      : 'Perfil profesional pendiente'

  return (
    <div className="in-pagina">
      <Header estilo="in" botonActivo="inicio" />

      <main className="in-contenido-principal">
        {/* Resumen de actividad del usuario */}
        <section className="in-resumen-seccion">
          <div className="in-resumen-encabezado">
            <div>
              <h1>Hola, {nombreUsuario}</h1>
              <p className="in-subtitulo">
                Aquí tienes el resumen de tu actividad reciente en TrabajITO.
              </p>
            </div>
            <div className="in-resumen-acciones">
              <Link to="/mi-perfil" className="in-btn-secundario">
                Mi cuenta
              </Link>
              <Link to="/perfil-profesional" className="in-btn-primario">
                {tienePerfil ? 'Mi perfil profesional' : 'Ofrecer servicios'}
              </Link>
            </div>
          </div>

          <div className="in-resumen-kpis">
            <div className="in-kpi-card">
              <span className="in-kpi-etiqueta">Estado de tu cuenta</span>
              <strong className="in-kpi-valor">
                {cargandoResumen ? '...' : estadoPerfilTexto}
              </strong>
              <Link to="/perfil-profesional" className="in-kpi-enlace">
                Gestionar perfil →
              </Link>
            </div>

            <div className="in-kpi-card">
              <span className="in-kpi-etiqueta">Contrataciones</span>
              <strong className="in-kpi-valor">
                {cargandoResumen ? '...' : totalContrataciones}
              </strong>
              <Link to="/contrataciones" className="in-kpi-enlace">
                Ver contrataciones →
              </Link>
            </div>

            <div className="in-kpi-card">
              <span className="in-kpi-etiqueta">Notificaciones sin leer</span>
              <strong className="in-kpi-valor">
                {cargandoResumen ? '...' : noLeidas}
              </strong>
              <Link to="/notificaciones" className="in-kpi-enlace">
                Ver notificaciones →
              </Link>
            </div>
          </div>

          <div className="in-resumen-listas">
            <div className="in-lista-card">
              <div className="in-lista-header">
                <h2>Contrataciones recientes</h2>
                <Link to="/contrataciones" className="in-btn-enlace">
                  Ver todas →
                </Link>
              </div>
              {cargandoResumen ? (
                <p className="in-lista-vacia">Cargando contrataciones...</p>
              ) : contrataciones.length === 0 ? (
                <p className="in-lista-vacia">
                  Aún no tienes contrataciones registradas.
                </p>
              ) : (
                <ul className="in-lista-items">
                  {contrataciones.map((c) => (
                    <li key={c.id_contratacion} className="in-lista-item">
                      <div>
                        <strong>
                          Contratación #{c.id_contratacion}
                        </strong>
                        <p>{c.descripcion_servicio || 'Sin descripción'}</p>
                      </div>
                      <span className="in-pill-estado">
                        {c.estado?.estado_contratacion ||
                          c.estado?.nombre ||
                          'Activa'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="in-lista-card">
              <div className="in-lista-header">
                <h2>Notificaciones recientes</h2>
                <Link to="/notificaciones" className="in-btn-enlace">
                  Ver todas →
                </Link>
              </div>
              {cargandoResumen ? (
                <p className="in-lista-vacia">Cargando notificaciones...</p>
              ) : notificaciones.length === 0 ? (
                <p className="in-lista-vacia">
                  No tienes notificaciones recientes.
                </p>
              ) : (
                <ul className="in-lista-items">
                  {notificaciones.map((n) => (
                    <li key={n.id_notificacion} className="in-lista-item">
                      <div>
                        <strong>{n.titulo || 'Notificación'}</strong>
                        <p>{n.mensaje || ''}</p>
                      </div>
                      {!n.leida && (
                        <span className="in-pill-estado in-pill-nueva">
                          Nueva
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* Buscador */}
        <section className="in-buscador-seccion">
          <div className="in-buscador-contenedor">
            <label htmlFor="inicio-busqueda">
              ¿Qué necesitas resolver hoy?
            </label>

            <form className="in-buscador" onSubmit={buscarTrabajadores}>
              <div className="in-buscador-input">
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

            <button
              type="button"
              onClick={() => navigate('/catalogo')}
              className="in-btn-enlace"
            >
              Ver catálogo →
            </button>
          </div>

          <div className="in-grid-oficios">
            {oficios.map((oficio) => (
              <div key={oficio.id} className="in-tarjeta-oficio">
                <div className="in-icono-oficio">{oficio.icono}</div>

                <h3>{oficio.nombre}</h3>
                <p>{oficio.desc}</p>
              </div>
            ))}
          </div>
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

      <Footer className="in-footer" />
    </div>
  )
}
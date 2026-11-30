import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
import { obtenerToken } from '../services/apiClient.js'
import { cerrarSesion, obtenerUsuarioActual } from '../services/authApi.js'

// Rutas del shell que no requieren sesión (el catálogo es público).
const RUTAS_PUBLICAS = ['/catalogo', '/buscar']

export default function InicioAutenticado() {
  const navigate = useNavigate()
  const location = useLocation()

  const [usuario, setUsuario] = useState(null)
  const [error, setError] = useState('')
  const [cerrando, setCerrando] = useState(false)

  const rutaPublica = RUTAS_PUBLICAS.includes(location.pathname)

  useEffect(() => {
    if (!obtenerToken()) {
      return undefined
    }

    const controlador = new AbortController()

    obtenerUsuarioActual({ signal: controlador.signal })
      .then((cuenta) => {
        if (!controlador.signal.aborted) {
          setUsuario(cuenta)
        }
      })
      .catch((err) => {
        if (err.name === 'AbortError' || controlador.signal.aborted) return
        if (err.status === 401) return

        setError(
          `No se pudo validar la sesión. Comprueba que Laravel esté encendido. ${err.message}`
        )
      })

    return () => controlador.abort()
  }, [navigate])

  const manejarCerrarSesion = useCallback(async () => {
    if (cerrando) return

    setCerrando(true)

    try {
      await cerrarSesion()
    } catch {
      // El servicio gestiona la eliminación del token.
    } finally {
      navigate('/', { replace: true })
    }
  }, [cerrando, navigate])

  // Sin sesión solo se puede estar en las rutas públicas del shell.
  if (!obtenerToken() && !rutaPublica) {
    return <Navigate to="/login" replace />
  }

  if (error && !rutaPublica) {
    return (
      <main className="tj-ruta-pagina">
        <section className="tj-ruta-tarjeta">
          <h1>No fue posible validar tu sesión</h1>
          <p role="alert">{error}</p>
          <nav className="tj-ruta-acciones">
            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Reintentar
            </button>
            <Link to="/">Volver al inicio</Link>
          </nav>
        </section>
      </main>
    )
  }

  if (!usuario && !rutaPublica) {
    return (
      <main className="tj-ruta-pagina">
        <section className="tj-ruta-tarjeta">
          <p role="status">Verificando sesión con Laravel...</p>
        </section>
      </main>
    )
  }

  if (location.pathname === '/inicio' && usuario?.es_administrador) {
    return <Navigate to="/administracion" replace />
  }

  // Shell persistente: el header y el footer se montan una sola vez y
  // al navegar entre las vistas solo cambia el contenido del Outlet.
  return (
    <LayoutAplicacion>
      <Outlet context={{ usuario, cerrarSesion: manejarCerrarSesion }} />
    </LayoutAplicacion>
  )
}

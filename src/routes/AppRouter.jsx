import { useEffect } from 'react'
import { Link, Navigate, Route, Routes, useNavigate, useOutletContext } from 'react-router'

import App from '../App.jsx'
import Presentacion from '../pages/Presentacion.jsx'
import Registro from '../pages/Registro.jsx'
import Recuperacion from '../pages/Recuperacion.jsx'
import MiPerfil from '../pages/MiPerfil.jsx'
import Catalogo from '../pages/Catalogo.jsx'
import PerfilProfesional from '../pages/PerfilProfesional.jsx'
import PortafolioLayout from './PortafolioLayout.jsx'
import { PortafolioPropio, DetallePublicacion } from '../features/portafolio/Portafolio.jsx'
import NuevaPublicacion from '../features/portafolio/NuevaPublicacion.jsx'
import Solicitudes from '../pages/solicitudes.jsx'
import Contrataciones from '../pages/contratacion.jsx'
import Notificaciones from '../pages/notificaciones.jsx'
import BandejasLayout from './BandejasLayout.jsx'
import PerfilPublico from '../pages/PerfilPublico';
import InicioAutenticado from './InicioAutenticado.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import { EVENTO_SESION_EXPIRADA, obtenerToken } from '../services/apiClient.js'
import Administracion from '../pages/Administracion.jsx'
import './AppRouter.css'
import RestablecerContrasena from '../pages/RestablecerContrasena.jsx'
import RutaProtegida from './RutaProtegida.jsx'
import TerminosCondiciones from '../pages/TerminosCondiciones.jsx'
import AvisoPrivacidad from '../pages/AvisoPrivacidad.jsx'

// Mapa de rutas de TrabajITO
const modulos = [
  { ruta: '/', nombre: 'Presentación', descripcion: 'Página principal de TrabajITO', estado: 'existente' },
  { ruta: '/login', nombre: 'Inicio de sesión', descripcion: 'Formulario de inicio de sesión', estado: 'existente' },
  { ruta: '/registro', nombre: 'Registro', descripcion: 'Formulario de registro', estado: 'existente' },
  { ruta: '/recuperar', nombre: 'Recuperación', descripcion: 'Recuperación de contraseña', estado: 'existente' },
  { ruta: '/inicio', nombre: 'Inicio de usuario', descripcion: 'Pantalla con sesión validada', estado: 'existente' },
  { ruta: '/mi-perfil', nombre: 'Mi perfil', descripcion: 'Información y seguridad de la cuenta', estado: 'existente' },
  { ruta: '/catalogo', nombre: 'Catálogo', descripcion: 'Catálogo de profesionales', estado: 'existente' },
  { ruta: '/solicitudes', nombre: 'Solicitudes', descripcion: 'Historial de solicitudes de habilitación', estado: 'existente' },
  { ruta: '/contrataciones', nombre: 'Contrataciones', descripcion: 'Gestión y seguimiento de contrataciones', estado: 'existente' },
  { ruta: '/notificaciones', nombre: 'Notificaciones', descripcion: 'Consulta y gestión de notificaciones', estado: 'existente' },
  { ruta: '/explorar', nombre: 'Exploración de trabajadores', descripcion: 'Exploración', estado: 'pendiente' },
  { ruta: '/perfil-profesional', nombre: 'Perfil profesional', descripcion: 'Perfil profesional', estado: 'existente' },
  { ruta: '/administracion', nombre: 'Administración', descripcion: 'Administración', estado: 'pendiente' },
]

function ConTitulo({ titulo, registro = false, children }) {
  useEffect(() => {
    const tituloPrevio = document.title

    document.title = `${titulo} | TrabajITO`
    document.documentElement.lang = 'es'

    if (registro) {
      document.documentElement.classList.add('trabajito-registro-route')
    }

    return () => {
      document.title = tituloPrevio

      if (registro) {
        document.documentElement.classList.remove('trabajito-registro-route')
      }
    }
  }, [titulo, registro])

  return children
}

function Marcador({ nombre, descripcion, restringida = false }) {
  return (
    <main className="tj-ruta-pagina">
      <section className="tj-ruta-tarjeta">
        <span className="tj-ruta-etiqueta">Módulo en preparación</span>
        <h1>{nombre}</h1>
        <p>{descripcion}</p>

        <p className="tj-ruta-nota">
          {restringida
            ? 'Esta ruta muestra un aviso temporal. La validación de permisos se integrará con Laravel Sanctum.'
            : 'La vista funcional se incorporará cuando se desarrolle su Work Item correspondiente.'}
        </p>

        <nav className="tj-ruta-acciones" aria-label="Navegación de desarrollo">
          <Link to="/rutas">Ver mapa de rutas</Link>
          <Link to="/inicio">Volver al inicio</Link>
        </nav>
      </section>
    </main>
  )
}

function MapaRutas() {
  return (
    <main className="tj-ruta-pagina">
      <section className="tj-ruta-tarjeta tj-ruta-amplia">
        <span className="tj-ruta-etiqueta">Prueba de rutas</span>
        <h1>Rutas de TrabajITO</h1>
        <p>
          Prueba la navegación. Las páginas marcadas como reservadas todavía no tienen
          funcionalidad implementada.
        </p>

        <div className="tj-ruta-lista">
          {modulos.map((modulo) => (
            <Link
              className="tj-ruta-item"
              key={modulo.ruta}
              to={modulo.ruta}
            >
              <span>
                <strong>{modulo.nombre}</strong>
                <small>{modulo.descripcion}</small>
                <code>{modulo.ruta}</code>
              </span>

              <span className="tj-ruta-estado">
                {modulo.estado === 'existente' ? 'Vista existente' : 'Reservada'}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function NoEncontrada() {
  return (
    <main className="tj-ruta-pagina">
      <section className="tj-ruta-tarjeta">
        <span className="tj-ruta-etiqueta">Error 404</span>
        <h1>Esta página no existe</h1>
        <p>
          La dirección solicitada no coincide con ninguna ruta registrada
          de TrabajITO.
        </p>

        <nav className="tj-ruta-acciones" aria-label="Navegación de error">
          <Link to="/">Volver al inicio</Link>
          <Link to="/rutas">Consultar rutas</Link>
        </nav>
      </section>
    </main>
  )
}

function PresentacionConNavegacion() {
  if (obtenerToken()) {
    return <Navigate to="/inicio" replace />
  }

  return (
    <ConTitulo titulo="Presentación">
      <Presentacion />
    </ConTitulo>
  )
}

function AccesoRestringido({
  titulo,
  mensaje,
  enlace = "/inicio",
  textoEnlace = "Volver al inicio",
}) {
  return (
    <ConTitulo titulo={titulo}>
      <main className="tj-ruta-pagina">
        <section
          className="tj-ruta-tarjeta"
          role="alert"
          aria-labelledby="titulo-acceso-restringido"
        >
          <span className="tj-ruta-etiqueta">Acceso restringido</span>
          <h1 id="titulo-acceso-restringido">{titulo}</h1>
          <p>{mensaje}</p>
          <nav className="tj-ruta-acciones" aria-label="Opciones disponibles">
            <Link to={enlace}>{textoEnlace}</Link>
          </nav>
        </section>
      </main>
    </ConTitulo>
  )
}

// Protege la bandeja de solicitudes según los permisos devueltos por /me.
function InicioPorRol() {
  const { usuario } = useOutletContext()

  if (usuario?.es_administrador) {
    return <Navigate to="/administracion" replace />
  }

  return null
}

function SolicitudesProtegidas() {
  const { usuario } = useOutletContext()

  if (usuario?.es_administrador) {
    return <Navigate to="/administracion" replace />
  }

  if (!usuario?.es_trabajador_habilitado) {
    return (
      <AccesoRestringido
        titulo="Perfil profesional no habilitado"
        mensaje="Todavía no tienes habilitado tu perfil profesional. Revisa tu perfil y consulta los pasos necesarios para solicitar o completar la habilitación."
        enlace="/perfil-profesional"
        textoEnlace="Revisar mi perfil profesional"
      />
    )
  }

  return (
    <ConTitulo titulo="Solicitudes">
      <Solicitudes />
    </ConTitulo>
  )
}

function ContratacionesProtegidas() {
  const { usuario } = useOutletContext()

  if (usuario?.es_administrador) {
    return <Navigate to="/administracion" replace />
  }

  return (
    <ConTitulo titulo="Contrataciones">
      <Contrataciones />
    </ConTitulo>
  )
}

function PerfilProfesionalProtegido() {
  const { usuario } = useOutletContext()

  if (usuario?.es_administrador) {
    return <Navigate to="/administracion" replace />
  }

  return (
    <ConTitulo titulo="Perfil profesional">
      <PerfilProfesional />
    </ConTitulo>
  )
}

function NuevaPublicacionProtegida() {
  const { usuario } = useOutletContext()

  if (!usuario?.es_trabajador_habilitado) {
    return (
      <ConTitulo titulo="Publicar trabajo">
        <div className="tj-container tj-section tj-stack">
          <h1>Tu perfil profesional aún no está habilitado</h1>
          <p>
            Para publicar trabajos finalizados necesitas tener un perfil
            profesional habilitado por el administrador.
          </p>
          <Link
            to="/perfil-profesional"
            className="tj-button tj-button-secondary"
          >
            Consultar mi perfil y habilitación
          </Link>
        </div>
      </ConTitulo>
    )
  }

  return (
    <ConTitulo titulo="Publicar trabajo">
      <NuevaPublicacion />
    </ConTitulo>
  )
}
function AdministracionProtegida() {
  const { usuario } = useOutletContext()

  if (!usuario?.es_administrador) {
    return (
      <AccesoRestringido
        titulo="Acceso denegado"
        mensaje="No tienes permisos para acceder al módulo de administración. Esta sección está disponible únicamente para cuentas administradoras."
      />
    )
  }

  return (
    <ConTitulo titulo="Administración">
      <Administracion />
    </ConTitulo>
  )
}
// Atiende las respuestas 401 de los servicios autenticados
function VigilarSesion() {
  const navigate = useNavigate()

  useEffect(() => {
    const manejarSesionExpirada = () => {
      navigate('/login', { replace: true })
    }

    window.addEventListener(EVENTO_SESION_EXPIRADA, manejarSesionExpirada)

    return () => {
      window.removeEventListener(EVENTO_SESION_EXPIRADA, manejarSesionExpirada)
    }
  }, [navigate])

  return null
}
function PublicacionPublica() {
  return (
    <>
      <Header botonActivo="catalogo" />
      <main>
        <DetallePublicacion />
      </main>
      <Footer className="perfil-publico-footer" />
    </>
  )
}
export default function AppRouter() {
  return (
    <>
      <VigilarSesion />

      <Routes>
        {/* Presentación */}
        <Route
          path="/"
          element={<PresentacionConNavegacion />}
        />

        {/* Inicio de sesión */}
        <Route
          path="/login"
          element={
            <ConTitulo titulo="Inicio de sesión">
              <App />
            </ConTitulo>
          }
        />

        {/* Registro */}
        <Route
          path="/registro"
          element={
            <ConTitulo titulo="Registro" registro>
              <Registro />
            </ConTitulo>
          }
        />

        {/* Páginas legales de acceso público */}
        <Route
          path="/terminos-y-condiciones"
          element={
            <ConTitulo titulo="Términos y condiciones">
              <TerminosCondiciones />
            </ConTitulo>
          }
        />

        <Route
          path="/aviso-de-privacidad"
          element={
            <ConTitulo titulo="Aviso de privacidad">
              <AvisoPrivacidad />
            </ConTitulo>
          }
        />

        {/* Recuperación */}
        <Route
          path="/recuperar"
          element={
            <ConTitulo titulo="Recuperación">
              <Recuperacion />
            </ConTitulo>
          }
        />
        {/* Restablecimiento de contraseña */}
        <Route
          path="/restablecer-contrasena"
          element={
            <ConTitulo titulo="Restablecer contraseña">
              <RestablecerContrasena />
            </ConTitulo>
          }
        />
        <Route
          path="/reset-password/:token"
          element={
            <ConTitulo titulo="Restablecer contraseña">
              <RestablecerContrasena />
            </ConTitulo>
          }
        />
        
        {/* Catálogo */}
        <Route
          path="/catalogo"
          element={
            <ConTitulo titulo="Catálogo de profesionales">
              <Catalogo />
            </ConTitulo>
          }
        />

        {/* Ruta pública de búsqueda de trabajadores */}
        <Route
          path="/buscar"
          element={
            <ConTitulo titulo="Catálogo de profesionales">
              <Catalogo />
            </ConTitulo>
          }
        />

        {/* Perfil público */}
        <Route
          path="/perfiles/:id"
          element={
            <ConTitulo titulo="Perfil del Profesional">
              <PerfilPublico />
            </ConTitulo>
          }
        />
        <Route
           path="/publicaciones/:id"
           element={
            <ConTitulo titulo="Detalle de publicación">
              <PublicacionPublica />
            </ConTitulo>
       }
        />
        {/* Mapa de rutas */}
        <Route
          path="/rutas"
          element={
            <ConTitulo titulo="Rutas">
              <MapaRutas />
            </ConTitulo>
          }
        />

        {/* Rutas que requieren sesión */}

        <Route
          element={
            <RutaProtegida>
              <InicioAutenticado />
            </RutaProtegida>
          }
        >
          <Route
            path="/inicio"
            element={<InicioPorRol />}
          />

          <Route
            path="/mi-perfil"
            element={
              <ConTitulo titulo="Mi perfil">
                <MiPerfil />
              </ConTitulo>
            }
          />

          <Route element={<BandejasLayout />}>
            <Route
              path="/solicitudes"
              element={<SolicitudesProtegidas />}
            />

            <Route
              path="/contrataciones"
              element={<ContratacionesProtegidas />}
            />

            <Route
              path="/notificaciones"
              element={
                <ConTitulo titulo="Notificaciones">
                  <Notificaciones />
                </ConTitulo>
              }
            />
          </Route>

          <Route
            path="/perfil-profesional"
            element={<PerfilProfesionalProtegido />}
          />

          <Route element={<PortafolioLayout />}>
            <Route path="/portafolio" element={<ConTitulo titulo="Mi portafolio"><PortafolioPropio /></ConTitulo>} />
            <Route path="/portafolio/nueva" element={<NuevaPublicacionProtegida />} />
            <Route path="/portafolio/:id" element={<ConTitulo titulo="Editar publicación"><DetallePublicacion edicion /></ConTitulo>} />
          </Route>

          <Route
            path="/explorar"
            element={
              <ConTitulo titulo="Exploración">
                <Marcador
                  nombre="Exploración de trabajadores"
                  descripcion="Catálogo, filtros y resultados de búsqueda de profesionales."
                />
              </ConTitulo>
            }
          />

          <Route
            path="/administracion"
            element={<AdministracionProtegida />}
          />
        </Route>

        {/* Error 404 */}
        <Route
          path="*"
          element={
            <ConTitulo titulo="Página no encontrada">
              <NoEncontrada />
            </ConTitulo>
          }
        />
      </Routes>
    </>
  )
}

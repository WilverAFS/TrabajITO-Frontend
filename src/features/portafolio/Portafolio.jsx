import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useOutletContext } from 'react-router'
import { Avisos, CabeceraPagina, Campo, Dialogo, Resultado } from '../../components/ui/Interfaz.jsx'
import { BanderaIcono } from '../../components/Iconos.jsx'
import ModalReporte from '../../components/ModalReporte.jsx'
import { fechaLegible } from '../../components/ui/formatos.js'
import { useAccion } from '../../components/ui/useAccion.js'
import { useConsulta } from '../../components/ui/useConsulta.js'
import { cargarEvidencias, eliminarEvidencia, listarMisTrabajos, obtenerPublicacion } from '../../services/publicacionesApi.js'
import { obtenerTrabajadorPublico } from '../../services/trabajadoresApi.js'
import { GaleriaEvidencias, Opinion, TarjetaTrabajo } from './ContenidoTrabajo.jsx'
import EditarPublicacion from './EditarPublicacion.jsx'
import FormularioValoracion from '../valoraciones/FormularioValoracion.jsx'
import { obtenerToken } from '../../services/apiClient.js'
import { obtenerUsuarioActual } from '../../services/authApi.js'
import { obtenerContratacion } from '../../services/contratacionesApi.js'

export function PortafolioPropio() {
  const { usuario } = useOutletContext() ?? {}
  const consulta = useConsulta(listarMisTrabajos, {}, Boolean(usuario?.tiene_perfil_profesional))
  const [reputacion, setReputacion] = useState(null)

  useEffect(() => {
    if (!usuario?.id_trabajador) return undefined

    const controlador = new AbortController()

    obtenerTrabajadorPublico(usuario.id_trabajador, { signal: controlador.signal })
      .then(setReputacion)
      .catch(() => {})

    return () => controlador.abort()
  }, [usuario?.id_trabajador])

  if (!usuario) {
    return <div className="tj-container tj-section tj-stack">
      <p>Cargando tu portafolio...</p>
    </div>
  }

  if (!usuario?.tiene_perfil_profesional) {
    return <div className="tj-container tj-section tj-stack">
      <h1>Mi portafolio</h1>
      <p>Necesitas un perfil profesional para tener un portafolio.</p>
      <Link to="/perfil-profesional" className="tj-button tj-button-secondary">Crear mi perfil profesional</Link>
    </div>
  }

  const promedio = reputacion?.calificacion_promedio != null
    ? parseFloat(reputacion.calificacion_promedio).toFixed(1)
    : null
  const totalOpiniones = Number(reputacion?.total_valoraciones ?? 0)

  return <>
    <CabeceraPagina titulo="Mi portafolio" descripcion="Gestiona tus trabajos publicados, evidencias y opiniones asociadas." />
    <div className="tj-container tj-section tj-stack">
      {!usuario?.es_trabajador_habilitado && (
        <p className="tj-muted">Tu perfil profesional aún no está habilitado.</p>
      )}

      <section className="tj-card tj-stack">
        <h2>Mi reputación</h2>
        <div className="pf-resumen">
          <div>
            <strong>{consulta.datos?.length ?? 0}</strong>
            <span>Publicaciones</span>
          </div>
          <div>
            <strong>{promedio != null ? `${promedio} / 5` : '—'}</strong>
            <span>Valoración</span>
          </div>
          <div>
            <strong>{totalOpiniones}</strong>
            <span>{totalOpiniones === 1 ? 'Opinión' : 'Opiniones'}</span>
          </div>
        </div>
        {totalOpiniones === 0 && (
          <p className="tj-muted">Sin opiniones todavía</p>
        )}
      </section>

      <Resultado consulta={consulta} vacio={consulta.datos?.length === 0 ? 'Aún no tienes trabajos publicados.' : ''}>
        <div className="tj-grid">{consulta.datos?.map((trabajo) => <TarjetaTrabajo propio trabajo={trabajo} key={trabajo.id_publicacion} />)}</div>
      </Resultado>
    </div>
  </>
}

function GestionEvidencias({ publicacion, refrescar }) {
  const accion = useAccion()
  const [evidenciaPendiente, setEvidenciaPendiente] = useState(null)

  function cargar(evento) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const archivos = [...formulario.elements.archivos.files]
    accion.ejecutar(() => {
      if (!archivos.length) throw new Error('Selecciona al menos un archivo.')
      if (archivos.length > 13) throw new Error('Selecciona hasta 13 archivos.')
      return cargarEvidencias(publicacion.id_publicacion, archivos)
    }, {
      exito: 'Evidencias cargadas.',
      alCompletar: () => { formulario.reset(); refrescar() },
      alConflicto: refrescar,
    })
  }

  function retirar(id) {
    setEvidenciaPendiente(id)
  }

  function confirmarRetiro() {
    if (evidenciaPendiente === null) return

    accion.ejecutar(
      () => eliminarEvidencia(evidenciaPendiente),
      {
        exito: 'Archivo retirado.',
        alCompletar: () => {
          setEvidenciaPendiente(null)
          refrescar()
        },
        alConflicto: refrescar,
      }
    )
  }

  return <section className="tj-card tj-stack">
    <div><h2>Evidencias del trabajo</h2><p className="tj-muted">Hasta 10 imágenes de 10 MB y 3 videos de 100 MB por publicación.</p></div>
    <GaleriaEvidencias evidencias={publicacion.evidencias} titulo={publicacion.titulo} eliminar={retirar} ocupada={accion.ocupada} privado={!publicacion.visible} />
    <form onSubmit={cargar} className="tj-form">
      <Campo etiqueta="Archivos" name="archivos" type="file" multiple required
        accept=".jpg,.jpeg,.png,.webp,.heic,.heif,.mp4,.webm,.mov" />
      <Avisos error={accion.error} exito={accion.exito} />
      <div><button type="submit" className="tj-button" disabled={accion.ocupada}>{accion.ocupada ? 'Cargando archivos…' : 'Cargar evidencias'}</button></div>
    </form>

    {evidenciaPendiente !== null && (
      <Dialogo
        titulo="Retirar evidencia"
        onClose={() => {
          if (!accion.ocupada) setEvidenciaPendiente(null)
        }}
      >
        <p>¿Retirar definitivamente este archivo del portafolio?</p>
        <Avisos error={accion.error} />
        <div className="tj-actions">
          <button
            type="button"
            className="tj-button tj-button-secondary"
            disabled={accion.ocupada}
            onClick={() => setEvidenciaPendiente(null)}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="tj-button tj-button-danger"
            disabled={accion.ocupada}
            onClick={confirmarRetiro}
          >
            {accion.ocupada ? 'Retirando…' : 'Sí, retirar evidencia'}
          </button>
        </div>
      </Dialogo>
    )}
  </section>
}

export function DetallePublicacion({ edicion = false }) {
  const { id } = useParams()
  const { usuario } = useOutletContext() ?? {}
  const { state } = useLocation()
  const navigate = useNavigate()
  const [modalReporte, setModalReporte] = useState(false)
  const consulta = useConsulta(obtenerPublicacion, { id, privada: Boolean(usuario) })
  const trabajo = consulta.datos

  const [resultadoElegibilidad, setResultadoElegibilidad] = useState(null)
  const [modalValoracion, setModalValoracion] = useState(false)
  const idContratacion = trabajo?.contratacion?.id_contratacion
  const valoracionActual = trabajo?.valoracion ?? null
  const tieneSesion = Boolean(obtenerToken())
  const cargandoElegibilidad = Boolean(
    idContratacion && tieneSesion
    && resultadoElegibilidad?.idContratacion !== idContratacion
  )
  const datosElegibilidad = resultadoElegibilidad?.idContratacion === idContratacion
    ? resultadoElegibilidad
    : null
  const usuarioSesion = datosElegibilidad?.usuario
  const contratacionValoracion = datosElegibilidad?.contratacion

  useEffect(() => {
    if (!idContratacion || !obtenerToken()) return undefined

    let activo = true

    obtenerUsuarioActual({ notificarSesion: false })
      .then(async (usuarioActual) => {
        const datosContratacion = await obtenerContratacion(idContratacion)
        if (activo) {
          setResultadoElegibilidad({
            idContratacion,
            usuario: usuarioActual,
            contratacion: datosContratacion,
          })
        }
      })
      .catch(() => {
        if (activo) {
          setResultadoElegibilidad({
            idContratacion,
            usuario: null,
            contratacion: null,
            error: true,
          })
        }
      })

    return () => { activo = false }
  }, [idContratacion])

  const esClienteContratante =
    Number(contratacionValoracion?.cliente?.id_usuario) === Number(usuarioSesion?.id_usuario)

  const contratacionFinalizada =
    Number(contratacionValoracion?.estado?.id_estado_contratacion) === 5

  const puedeValorar = Boolean(esClienteContratante && contratacionFinalizada)

  const acceso = !edicion || Number(trabajo?.trabajador?.id_trabajador) === Number(usuario?.id_trabajador)
  const regreso = edicion ? '/portafolio' : trabajo?.trabajador ? `/perfiles/${trabajo.trabajador.id_trabajador}#portafolio` : '/catalogo'
  // Esta vista es pública (fuera del shell): el usuario del contexto no
  // existe aquí, así que la propiedad se confirma con la sesión cargada
  // para la elegibilidad. Sin sesión la bandera se muestra de inmediato
  // y el clic lleva a /login.
  const esPropia = Number(trabajo?.trabajador?.id_trabajador) === Number(usuario?.id_trabajador)
    || Number(trabajo?.trabajador?.id_trabajador) === Number(usuarioSesion?.id_trabajador)
  const sesionResuelta = !obtenerToken() || Boolean(usuario || usuarioSesion)

  function handleReportar() {
    if (!obtenerToken()) {
      navigate('/login')
      return
    }
    setModalReporte(true)
  }

  return <>
    <CabeceraPagina titulo={acceso && trabajo ? trabajo.titulo : edicion ? 'Gestionar publicación' : 'Trabajo publicado'}
      descripcion={acceso && trabajo ? `${trabajo.trabajador?.nombre_completo || ''} · ${fechaLegible(trabajo.fecha_publicacion)}` : undefined}
      volver={{ to: regreso, texto: edicion ? 'Volver a mi portafolio' : 'Volver al catálogo o perfil' }}
      acciones={!edicion && trabajo && sesionResuelta && !esPropia ? (
        <button type="button" className="tj-icon-button" aria-label="Reportar publicación" title="Reportar publicación" onClick={handleReportar}>
          <BanderaIcono />
        </button>
      ) : undefined} />
    <div className="tj-container tj-section tj-stack">
      <Resultado consulta={consulta} vacio={trabajo && !acceso ? 'Solo quien publicó este trabajo puede editarlo.' : ''}>
        {trabajo && acceso && (
          <>
            {edicion ? <>
              <Avisos exito={state?.mensaje} />
              {!trabajo.visible && <p className="tj-alert">Esta publicación está oculta.</p>}
              <EditarPublicacion publicacion={trabajo} refrescar={consulta.refrescar} />
              <GestionEvidencias publicacion={trabajo} refrescar={consulta.refrescar} />
            </> : <section className="tj-card tj-stack">
              <div><h2>Descripción del trabajo</h2><p className="tj-text-preserve">{trabajo.descripcion}</p></div>
                {trabajo.evidencias?.length > 0 && (<GaleriaEvidencias evidencias={trabajo.evidencias} titulo={trabajo.titulo} privado={!trabajo.visible} />)}
            </section>}
            {!edicion && (
              <section className="tj-card tj-stack">
                <h2>Valoración del servicio</h2>

                {cargandoElegibilidad ? (
                  <p className="tj-muted" role="status">Comprobando si puedes valorar este servicio...</p>
                ) : puedeValorar ? (
                  <>
                    <p className="tj-muted">
                      {valoracionActual
                        ? 'Ya compartiste tu experiencia. Puedes modificar tu valoración.'
                        : 'Tu contratación está finalizada. Comparte tu experiencia con este trabajador.'}
                    </p>
                    <div className="tj-actions">
                      <button
                        type="button"
                        className="tj-button"
                        onClick={() => setModalValoracion(true)}
                      >
                        {valoracionActual ? 'Editar mi valoración' : 'Valorar servicio'}
                      </button>
                    </div>
                  </>
                ) : !tieneSesion ? (
                  <p className="tj-muted">
                    Inicia sesión con la cuenta del cliente que contrató este servicio para poder valorarlo.
                  </p>
                ) : !contratacionValoracion ? (
                  <p className="tj-muted">
                    No se pudo comprobar la contratación asociada a esta publicación.
                  </p>
                ) : !esClienteContratante ? (
                  <p className="tj-muted">
                    Solo el cliente que contrató este servicio puede publicar una valoración.
                  </p>
                ) : (
                  <p className="tj-muted">
                    Podrás valorar este servicio cuando la contratación esté finalizada.
                  </p>
                )}
              </section>
            )}

            {valoracionActual && (
              <section className="tj-card">
                <h2>Opinión del cliente</h2>
                <Opinion valoracion={valoracionActual} titulo="Servicio valorado" />
              </section>
            )}

            {modalValoracion && (
              <FormularioValoracion
                idPublicacion={trabajo.id_publicacion}
                idTrabajador={trabajo.trabajador?.id_trabajador}
                valoracion={valoracionActual}
                onClose={() => setModalValoracion(false)}
                onGuardada={() => {
                  consulta.refrescar()
                }}
              />
            )}

            {modalReporte && (
              <ModalReporte
                tipoObjetivo="PUBLICACION"
                idObjetivo={trabajo.id_publicacion}
                titulo="Reportar publicación"
                onClose={() => setModalReporte(false)}
              />
            )}
          </>
        )}
      </Resultado>
    </div>
  </>
}

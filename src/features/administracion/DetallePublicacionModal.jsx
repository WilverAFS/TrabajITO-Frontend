import { useEffect, useState } from 'react'
import { Dialogo } from '../../components/ui/Interfaz.jsx'
import { obtenerArchivoBackend } from '../../services/apiClient.js'
import { obtenerPublicacionAdmin } from '../../services/adminApi.js'

// Vista previa de una publicación para el administrador. Funciona aunque la
// publicación esté oculta: el backend permite verla al administrador.
// Recibe la publicación ya cargada o su id (entonces la consulta).
export default function DetallePublicacionModal({ idPublicacion, publicacion, onClose }) {
  const [datos, setDatos] = useState(publicacion ?? null)
  const [cargando, setCargando] = useState(!publicacion)
  const [error, setError] = useState('')
  const [abriendoEvidencia, setAbriendoEvidencia] = useState(null)

  useEffect(() => {
    if (publicacion) return undefined
    if (!idPublicacion) return undefined

    const controller = new AbortController()

    obtenerPublicacionAdmin(idPublicacion, { signal: controller.signal })
      .then((pub) => {
        setDatos(pub)
        setError('')
      })
      .catch((err) => {
        if (err.name === 'CanceledError' || err.name === 'AbortError') return
        setError(err.message || 'No se pudo cargar la publicación.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargando(false)
      })

    return () => controller.abort()
  }, [idPublicacion, publicacion])

  const handleVerEvidencia = async (evidencia) => {
    setAbriendoEvidencia(evidencia.id_evidencia)
    setError('')
    try {
      const archivo = await obtenerArchivoBackend(evidencia.archivo_url)
      window.open(URL.createObjectURL(archivo), '_blank', 'noopener,noreferrer')
    } catch (err) {
      setError(err.message || 'No se pudo abrir la evidencia.')
    } finally {
      setAbriendoEvidencia(null)
    }
  }

  const evidencias = Array.isArray(datos?.evidencias) ? datos.evidencias : []

  return (
    <Dialogo
      titulo={`Detalle de publicación #${datos?.id_publicacion ?? idPublicacion ?? ''}`}
      onClose={onClose}
    >
      {cargando ? (
        <p>Cargando publicación...</p>
      ) : !datos ? (
        <p role="alert">{error || 'No se encontró la publicación.'}</p>
      ) : (
        <div className="admin-detalle-lista">
          {error && <p role="alert">{error}</p>}
          <div>
            <strong>Título:</strong> {datos.titulo}
          </div>
          <div>
            <strong>Estado:</strong>{' '}
            <span
              className={`admin-badge ${datos.visible ? 'admin-badge-ok' : 'admin-badge-error'}`}
            >
              {datos.visible ? 'Visible' : 'Oculta'}
            </span>
          </div>
          <div>
            <strong>Fecha de publicación:</strong>{' '}
            {datos.fecha_publicacion
              ? new Date(datos.fecha_publicacion).toLocaleDateString()
              : '-'}
          </div>
          <div>
            <strong>Tipo:</strong> {datos.tipo?.tipo_publicacion || '-'}
          </div>
          <div>
            <strong>Trabajador:</strong>{' '}
            {datos.trabajador?.nombre_completo || `Trabajador #${datos.trabajador?.id_trabajador ?? ''}`}
          </div>
          <div>
            <strong>Descripción:</strong> {datos.descripcion || 'Sin descripción.'}
          </div>
          {datos.valoracion && (
            <div>
              <strong>Valoración:</strong> {datos.valoracion.calificacion} / 5
              {datos.valoracion.comentario ? ` — ${datos.valoracion.comentario}` : ''}
            </div>
          )}
          <div>
            <strong>Evidencias ({datos.total_evidencias ?? evidencias.length}):</strong>
            {evidencias.length === 0 ? (
              <span> Sin evidencias adjuntas.</span>
            ) : (
              <ul>
                {evidencias.map((ev) => (
                  <li key={ev.id_evidencia}>
                    Evidencia #{ev.id_evidencia}
                    {ev.tipo_archivo ? ` (${ev.tipo_archivo})` : ''}{' '}
                    <button
                      type="button"
                      className="admin-btn"
                      disabled={abriendoEvidencia === ev.id_evidencia}
                      onClick={() => handleVerEvidencia(ev)}
                    >
                      {abriendoEvidencia === ev.id_evidencia ? 'Abriendo...' : 'Ver archivo'}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="admin-modal-acciones">
        <button type="button" className="admin-btn" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </Dialogo>
  )
}

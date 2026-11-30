import { useState } from 'react'
import { Avisos, Campo, Dialogo } from './ui/Interfaz.jsx'
import { useAccion } from './ui/useAccion.js'
import { crearReporte } from '../services/reportesApi.js'
import { validarDescripcionReporte, validarMotivoReporte } from '../utils/validaciones.js'

// Modal para reportar un perfil profesional (tipoObjetivo 'PERFIL',
// idObjetivo = id_trabajador) o una publicación (tipoObjetivo
// 'PUBLICACION', idObjetivo = id_publicacion). El reporte lo revisa un
// administrador; el denunciante queda registrado en el backend.
export default function ModalReporte({ tipoObjetivo, idObjetivo, titulo, onClose }) {
  const accion = useAccion()
  const [motivo, setMotivo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  function enviar(evento) {
    evento.preventDefault()
    if (accion.ocupada || enviado) return

    const nuevosErrores = {
      motivo: validarMotivoReporte(motivo),
      descripcion: validarDescripcionReporte(descripcion),
    }
    setErrores(nuevosErrores)
    if (nuevosErrores.motivo || nuevosErrores.descripcion) return

    accion.ejecutar(
      () => crearReporte({
        tipo_objetivo: tipoObjetivo,
        id_objetivo: Number(idObjetivo),
        motivo: motivo.trim(),
        descripcion: descripcion.trim(),
      }),
      {
        exito: 'Reporte enviado. Un administrador lo revisará.',
        alCompletar: () => setEnviado(true),
      },
    )
  }

  return (
    <Dialogo titulo={titulo} onClose={onClose} cerrarAlClicFuera>
      {enviado ? (
        <>
          <Avisos exito={accion.exito} />
          <div className="tj-actions">
            <button type="button" className="tj-button" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={enviar} className="tj-form" noValidate>
          <Campo
            etiqueta="Motivo"
            name="motivo"
            value={motivo}
            maxLength={150}
            onChange={(evento) => { setMotivo(evento.target.value); setErrores((anterior) => ({ ...anterior, motivo: '' })) }}
            required
          />
          {errores.motivo && <p className="tj-error" role="alert">{errores.motivo}</p>}

          <Campo etiqueta="Descripción">
            {(id) => (
              <textarea
                id={id}
                name="descripcion"
                rows={5}
                value={descripcion}
                minLength={10}
                maxLength={2000}
                onChange={(evento) => { setDescripcion(evento.target.value); setErrores((anterior) => ({ ...anterior, descripcion: '' })) }}
                required
              />
            )}
          </Campo>
          {errores.descripcion && <p className="tj-error" role="alert">{errores.descripcion}</p>}

          <Avisos error={accion.error} />
          <div className="tj-actions">
            <button type="button" className="tj-button tj-button-secondary" onClick={onClose} disabled={accion.ocupada}>
              Cancelar
            </button>
            <button type="submit" className="tj-button" disabled={accion.ocupada}>
              {accion.ocupada ? 'Enviando…' : 'Enviar reporte'}
            </button>
          </div>
        </form>
      )}
    </Dialogo>
  )
}

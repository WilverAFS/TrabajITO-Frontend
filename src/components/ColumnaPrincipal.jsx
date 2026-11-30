import { useState } from 'react'
import { Opinion, TarjetaTrabajo } from '../features/portafolio/ContenidoTrabajo.jsx'
import { fechaLegible } from './ui/formatos.js'
import './ColumnaPrincipal.css'

export default function ColumnaPrincipal({ perfil, trabajos = [] }) {
  const [tabActiva, setTabActiva] = useState('informacion')

  const trabajosConOpinion = trabajos.filter((t) => Boolean(t.valoracion))
  const certificados = Array.isArray(perfil.certificados) ? perfil.certificados : []
  const totalValoraciones = Number(
    perfil.total_valoraciones ?? trabajosConOpinion.length ?? 0,
  )
  const promedio =
    perfil.calificacion_promedio != null
      ? parseFloat(perfil.calificacion_promedio)
      : 0
  const estrellasLlenas = Math.min(5, Math.max(0, Math.round(promedio)))

  return (
    <div className="columna-info-principal">
      <div className="tabs-navegacion">
        <button
          type="button"
          className={`tab-item ${tabActiva === 'informacion' ? 'activa' : ''}`}
          onClick={() => setTabActiva('informacion')}
        >
          Información
        </button>
        <button
          type="button"
          className={`tab-item ${tabActiva === 'trabajos' ? 'activa' : ''}`}
          onClick={() => setTabActiva('trabajos')}
        >
          Trabajos realizados ({trabajos.length})
        </button>
        <button
          type="button"
          className={`tab-item ${tabActiva === 'opiniones' ? 'activa' : ''}`}
          onClick={() => setTabActiva('opiniones')}
        >
          Opiniones ({totalValoraciones})
        </button>
        <button
          type="button"
          className={`tab-item ${tabActiva === 'certificados' ? 'activa' : ''}`}
          onClick={() => setTabActiva('certificados')}
        >
          Certificados ({certificados.length})
        </button>
      </div>

      {tabActiva === 'informacion' && (
        <>
          <div className="seccion-sobre-mi">
            <h2>Sobre {perfil.usuario?.nombre || 'este profesional'}</h2>
            <p className="texto-bio">
              {perfil.descripcion || 'Este trabajador aún no ha publicado una descripción.'}
            </p>
          </div>

          <div className="seccion-habilidades">
            <h2>En qué te puedo ayudar</h2>
            <div className="habilidades-chips">
              {perfil.oficios?.length > 0 ? (
                perfil.oficios.map((oficio) => (
                  <span key={oficio.id_oficio} className="chip-habilidad">
                    ✓ {oficio.nombre}
                  </span>
                ))
              ) : (
                <p className="texto-bio">Sin oficios registrados.</p>
              )}
            </div>
          </div>
        </>
      )}

      {tabActiva === 'certificados' && (
        <div className="seccion-habilidades">
          <h2>Certificados verificados</h2>
          {certificados.length > 0 ? (
            <div className="tj-stack">
              {certificados.map((cert) => (
                <div key={cert.id_certificado}>
                  <strong>✓ {cert.nombre}</strong>
                  <p className="texto-bio">
                    {cert.institucion_emisora}
                    {cert.fecha_emision ? ` · Emitido: ${fechaLegible(cert.fecha_emision)}` : ''}
                    {cert.fecha_vencimiento ? ` · Vence: ${fechaLegible(cert.fecha_vencimiento)}` : ''}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="texto-bio">Este trabajador aún no tiene certificados verificados.</p>
          )}
        </div>
      )}

      {(tabActiva === 'informacion' || tabActiva === 'trabajos') && (
        <div id="portafolio" className="seccion-portafolio">
          <h2>Portafolio</h2>
          {trabajos.length > 0 ? (
            <div className="tj-grid">
              {trabajos.map((trabajo) => (
                <TarjetaTrabajo key={trabajo.id_publicacion} trabajo={trabajo} />
              ))}
            </div>
          ) : (
            <p className="texto-bio">Aún no tiene trabajos publicados en su portafolio.</p>
          )}
        </div>
      )}

      {(tabActiva === 'informacion' || tabActiva === 'opiniones') && (
        <div id="opiniones" className="seccion-opiniones">
          <h2>Opiniones y comentarios</h2>

          {totalValoraciones > 0 && (
            <div className="rating-resumen-figma">
              <span className="rating-numero-figma">{promedio.toFixed(1)}</span>
              <div className="rating-estrellas-contenedor">
                <span
                  className="estrellas-naranjas"
                  aria-label={`${promedio.toFixed(1)} de 5 estrellas`}
                >
                  {'★'.repeat(estrellasLlenas)}
                  {'☆'.repeat(5 - estrellasLlenas)}
                </span>
                <span className="rating-total-texto">
                  {totalValoraciones}{' '}
                  {totalValoraciones === 1 ? 'opinión' : 'opiniones'}
                </span>
              </div>
            </div>
          )}

          {trabajosConOpinion.length > 0 ? (
            <div className="tj-stack">
              {trabajosConOpinion.map((trabajo) => (
                <Opinion
                  key={trabajo.id_publicacion}
                  valoracion={trabajo.valoracion}
                  titulo={trabajo.titulo}
                />
              ))}
            </div>
          ) : (
            <p className="texto-bio">Este trabajador aún no tiene opiniones publicadas.</p>
          )}
        </div>
      )}
    </div>
  )
}
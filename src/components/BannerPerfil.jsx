import { Link } from 'react-router'
import { Medio } from './ui/Interfaz.jsx'
import { BanderaIcono } from './Iconos.jsx'
import './BannerPerfil.css'

export default function BannerPerfil({ perfil, esPropio = false, onContratar, onReportar }) {
  const nombreCompleto = perfil.usuario?.nombre_completo || 'Trabajador'
  const totalValoraciones = Number(perfil.total_valoraciones || 0)
  const promedio =
    perfil.calificacion_promedio != null
      ? parseFloat(perfil.calificacion_promedio)
      : 0
  const estrellasLlenas = Math.min(5, Math.max(0, Math.round(promedio)))

  return (
    <div className="banner-azul-claro">
      <div className="contenedor-perfil">
        <Link to="/catalogo" className="btn-volver">
          ← Volver a resultados
        </Link>

        <div className="cabecera-perfil-figma">
          <Medio
            url={perfil.foto_url}
            nombre={nombreCompleto}
            className="foto-perfil-figma"
          />

          <div className="info-perfil-figma">
            <h1>{nombreCompleto}</h1>
            <p className="oficio-experiencia">
              {perfil.oficios?.length > 0
                ? perfil.oficios.map((o) => o.nombre).join(' · ')
                : 'Profesional de oficio'}
              {perfil.municipio?.municipio ? ` · ${perfil.municipio.municipio}` : ''}
            </p>

            <div className="rating-figma">
              {totalValoraciones > 0 ? (
                <>
                  <span
                    className="estrellitas"
                    aria-label={`${promedio.toFixed(1)} de 5 estrellas`}
                  >
                    {'★'.repeat(estrellasLlenas)}
                    {'☆'.repeat(5 - estrellasLlenas)}
                  </span>
                  <strong className="rating-num">{promedio.toFixed(1)}</strong>
                  <span className="rating-texto">
                    ({totalValoraciones}{' '}
                    {totalValoraciones === 1 ? 'opinión' : 'opiniones'})
                  </span>
                </>
              ) : (
                <span className="rating-texto">Sin opiniones todavía</span>
              )}
            </div>

            {perfil.disponibilidades?.length > 0 && (
              <p className="badge-verde-horario">
                <span className="bolita-verde">●</span> Horarios publicados por el trabajador
              </p>
            )}

            {esPropio ? (
              <Link
                to="/portafolio"
                className="btn-contratar-azul"
                style={{ display: 'inline-block', textDecoration: 'none' }}
              >
                Gestionar portafolio
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-contratar-azul"
                  onClick={onContratar}
                >
                  Contratar
                </button>
                <button
                  type="button"
                  className="btn-reportar"
                  aria-label="Reportar perfil"
                  title="Reportar perfil"
                  onClick={onReportar}
                >
                  <BanderaIcono /> Reportar
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
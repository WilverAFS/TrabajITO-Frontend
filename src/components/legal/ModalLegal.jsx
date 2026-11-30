import { Dialogo } from '../ui/Interfaz.jsx'
import ContenidoTerminos from './ContenidoTerminos.jsx'
import ContenidoAviso from './ContenidoAviso.jsx'
import '../../pages/Legal.css'

// Modal con el documento legal completo, sin salir de la página.
// Se cierra con el botón de la esquina, con el botón «Cerrar»
// o haciendo clic fuera del modal.
export default function ModalLegal({ documento, onClose, onCambiarDocumento }) {
  if (!documento) return null

  const esTerminos = documento === 'terminos'

  return (
    <Dialogo
      titulo={esTerminos ? 'Términos y condiciones' : 'Aviso de privacidad'}
      onClose={onClose}
      cerrarAlClicFuera
    >
      <article className="legal-documento legal-documento-modal">
        {esTerminos ? (
          <ContenidoTerminos
            sinTitulo
            alAbrirAviso={() => onCambiarDocumento('aviso')}
          />
        ) : (
          <ContenidoAviso sinTitulo />
        )}

        <nav className="legal-acciones" aria-label="Navegación legal">
          <button
            type="button"
            className="legal-enlace-boton"
            onClick={() => onCambiarDocumento(esTerminos ? 'aviso' : 'terminos')}
          >
            {esTerminos ? 'Ver el aviso de privacidad' : 'Ver los términos y condiciones'}
          </button>

          <button
            type="button"
            className="legal-enlace-boton"
            onClick={onClose}
          >
            Cerrar
          </button>
        </nav>
      </article>
    </Dialogo>
  )
}

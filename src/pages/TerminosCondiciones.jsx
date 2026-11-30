import { Link } from 'react-router'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
import ContenidoTerminos from '../components/legal/ContenidoTerminos.jsx'
import { obtenerToken } from '../services/apiClient.js'
import './Legal.css'

export default function TerminosCondiciones() {
  return (
    <LayoutAplicacion
      publico={!obtenerToken()}
      className="legal-pagina"
    >
      <main className="legal-principal">
        <article className="legal-documento">
          <ContenidoTerminos />

          <nav className="legal-acciones" aria-label="Navegación legal">
            <Link to="/">Ir al inicio</Link>
            <Link to="/aviso-de-privacidad">
              Aviso de privacidad
            </Link>
          </nav>
        </article>
      </main>
    </LayoutAplicacion>
  )
}

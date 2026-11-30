import { Link } from 'react-router'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
import ContenidoAviso from '../components/legal/ContenidoAviso.jsx'
import { obtenerToken } from '../services/apiClient.js'
import './Legal.css'

export default function AvisoPrivacidad() {
  return (
    <LayoutAplicacion
      publico={!obtenerToken()}
      className="legal-pagina"
    >
      <main className="legal-principal">
        <article className="legal-documento">
          <ContenidoAviso />

          <nav className="legal-acciones" aria-label="Navegación legal">
            <Link to="/">Ir al inicio</Link>
            <Link to="/terminos-y-condiciones">
              Términos y condiciones
            </Link>
          </nav>
        </article>
      </main>
    </LayoutAplicacion>
  )
}

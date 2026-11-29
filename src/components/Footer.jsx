// src/components/Footer.jsx
import { Link } from 'react-router'
import logo from '../assets/marca-oficial.png'
import './Footer.css'

export default function Footer({ className }) {
  return (
    <footer className={className}>
      <div className="contenedor-centrado footer-contenido in-footer-contenido">
        <div className="footer-logo-seccion in-footer-logo-texto">
          <img
            src={logo}
            alt="TrabajITO"
            className="footer-logo in-footer-logo"
          />
          <p>
            Conectamos clientes con trabajadores de oficio.
          </p>
        </div>

        <div className="footer-abajo in-footer-bottom">
          <p>© 2026 TrabajITO. Hecho para conectar.</p>

          <nav
            className="footer-enlaces"
            aria-label="Información legal"
          >
            <Link to="/terminos-y-condiciones">
              Términos y condiciones
            </Link>

            <span aria-hidden="true">·</span>

            <Link to="/aviso-de-privacidad">
              Aviso de privacidad
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
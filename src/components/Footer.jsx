// src/components/Footer.jsx
import { useState } from 'react'
import logo from '../assets/marca-oficial.png'
import ModalLegal from './legal/ModalLegal.jsx'
import './Footer.css'

export default function Footer({ className }) {
  const [documentoLegal, setDocumentoLegal] = useState(null)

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
            <button
              type="button"
              className="footer-enlace-boton"
              onClick={() => setDocumentoLegal('terminos')}
            >
              Términos y condiciones
            </button>

            <span aria-hidden="true">·</span>

            <button
              type="button"
              className="footer-enlace-boton"
              onClick={() => setDocumentoLegal('aviso')}
            >
              Aviso de privacidad
            </button>
          </nav>
        </div>
      </div>

      {documentoLegal && (
        <ModalLegal
          documento={documentoLegal}
          onClose={() => setDocumentoLegal(null)}
          onCambiarDocumento={setDocumentoLegal}
        />
      )}
    </footer>
  )
}

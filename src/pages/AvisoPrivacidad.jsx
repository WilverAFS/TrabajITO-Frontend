import { Link } from 'react-router'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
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
          <span className="legal-etiqueta">
            PROTECCIÓN DE DATOS PERSONALES
          </span>

          <h1>Aviso de privacidad</h1>

          <p className="legal-version">
            Versión preliminar — Diciembre de 2026
          </p>

          <p className="legal-aviso">
            TrabajITO es un proyecto exclusivamente académico.
            Por motivos de privacidad y seguridad, se solicita
            a los usuarios no ingresar datos personales sensibles,
            información confidencial ni documentos personales reales.
            Utiliza preferentemente datos y archivos de prueba.
          </p>

          <section>
            <h2>1. Identificación del proyecto</h2>

            <p>
              TrabajITO es un proyecto académico desarrollado
              por el Equipo 5 de Ingeniería en Sistemas Computacionales
              del Instituto Tecnológico de Oaxaca, como parte de la
              asignatura Gestión de Proyectos de Software.
            </p>

            <p>
              Su finalidad es educativa, demostrativa y de evaluación
              de las funcionalidades implementadas durante el desarrollo
              del sistema.
            </p>

            <p>
              La identidad legal, domicilio y medio de contacto
              del responsable del tratamiento de datos deberán
              confirmarse antes de la publicación definitiva
              de este aviso.
            </p>
          </section>

          <section>
            <h2>2. Datos personales</h2>
            <p>
              De acuerdo con las funcionalidades actuales,
              la plataforma puede tratar información como:
            </p>
            <ul>
              <li>Nombre y apellidos.</li>
              <li>Correo electrónico y teléfono.</li>
              <li>Credenciales de acceso y datos de sesión.</li>
              <li>Fotografía de perfil.</li>
              <li>Estado, municipio y ubicación profesional.</li>
              <li>Oficios, experiencia y disponibilidad.</li>
              <li>Certificados, imágenes y videos.</li>
              <li>Solicitudes, contrataciones y valoraciones.</li>
              <li>Reportes relacionados con el servicio.</li>
            </ul>
            <p>
              Se recomienda utilizar datos ficticios y documentos
              simulados para las pruebas académicas. No deberán
              ingresarse datos personales sensibles ni información
              confidencial de terceros.
            </p>
          </section>

          <section>
            <h2>3. Información que no debe proporcionarse</h2>

            <p>
              Por motivos de seguridad y debido al carácter académico
              del proyecto, se solicita no ingresar ni adjuntar:
            </p>

            <ul>
              <li>Información médica o relacionada con la salud.</li>
              <li>Datos biométricos o genéticos.</li>
              <li>Creencias religiosas u opiniones políticas.</li>
              <li>Información sobre orientación sexual.</li>
              <li>Identificaciones oficiales, CURP o RFC reales.</li>
              <li>Información bancaria o financiera.</li>
              <li>Documentos personales confidenciales.</li>
              <li>Información de terceros sin su autorización.</li>
              <li>Contraseñas utilizadas en otros servicios.</li>
            </ul>

            <p>
              Las fotografías, videos y certificados utilizados
              durante las demostraciones deberán ser preferentemente
              archivos de prueba que no comprometan la privacidad
              de ninguna persona.
            </p>
          </section>

          <section>
            <h2>4. Finalidades del tratamiento</h2>
            <p>
              La información registrada se utiliza para el funcionamiento,
              desarrollo, evaluación y demostración académica de TrabajITO.
              Las operaciones realizadas dentro del sistema no están
              destinadas a establecer relaciones comerciales reales.
            </p>
            <p>
              Debido a que se trata de un proyecto académico en
              desarrollo, no es posible garantizar una seguridad
              absoluta de la información. Por ello, se recomienda
              evitar el uso de datos reales innecesarios y no
              proporcionar información sensible o confidencial.
            </p>
            <ul>
              <li>Registrar y administrar cuentas.</li>
              <li>Autenticar usuarios y recuperar contraseñas.</li>
              <li>Gestionar perfiles profesionales.</li>
              <li>Facilitar la búsqueda y contratación de servicios.</li>
              <li>Gestionar publicaciones, evidencias y valoraciones.</li>
              <li>Revisar solicitudes de habilitación y reportes.</li>
              <li>Proteger la seguridad de la plataforma.</li>
            </ul>
            <p>
              Las finalidades secundarias y aquellas que
              requieran consentimiento específico deberán
              identificarse en la versión definitiva.
            </p>
          </section>

          <section>
            <h2>5. Visibilidad de la información</h2>
            <p>
              Los perfiles profesionales habilitados pueden
              mostrar información profesional y publicaciones
              visibles a otros usuarios y visitantes.
            </p>
            <p>
              Los documentos de certificados y las evidencias
              de publicaciones ocultas se encuentran sujetos
              a controles de acceso y autorización.
            </p>
          </section>

          <section>
            <h2>6. Seguridad de la información</h2>
            <p>
              La plataforma utiliza mecanismos de autenticación,
              validación y autorización para controlar el
              acceso a las cuentas y los recursos restringidos.
            </p>
          </section>

          <section>
            <h2>7. Almacenamiento en el navegador</h2>
            <p>
              TrabajITO utiliza el almacenamiento local del
              navegador para gestionar el token de autenticación
              durante la sesión del usuario.
            </p>
            <p>
              El uso de otras tecnologías de seguimiento
              deberá verificarse antes de aprobar este aviso.
            </p>
          </section>

          <section>
            <h2>8. Derechos ARCO</h2>
            <p>
              Los derechos de acceso, rectificación,
              cancelación y oposición permiten a las personas
              ejercer control sobre sus datos personales,
              conforme a las disposiciones aplicables.
            </p>
            <p>
              El medio de contacto y el procedimiento para
              ejercer estos derechos están pendientes de
              aprobación.
            </p>
          </section>

          <section>
            <h2>9. Conservación y transferencias</h2>
            <p>
              Los periodos de conservación, las transferencias
              de datos y los mecanismos para limitar su uso
              o divulgación deberán ser definidos por el
              responsable del tratamiento.
            </p>
          </section>

          <section>
            <h2>10. Cambios al aviso de privacidad</h2>
            <p>
              El procedimiento y medio oficial para comunicar
              modificaciones a este aviso deberán confirmarse
              antes de su publicación definitiva.
            </p>
          </section>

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

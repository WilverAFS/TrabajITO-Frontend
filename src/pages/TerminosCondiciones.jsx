import { Link } from 'react-router'
import LayoutAplicacion from '../components/LayoutAplicacion.jsx'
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
          <span className="legal-etiqueta">
            INFORMACIÓN LEGAL
          </span>

          <h1>Términos y condiciones</h1>

          <p className="legal-version">
            Versión preliminar — Diciembre de 2026
          </p>

          <p className="legal-aviso">
            TrabajITO es un proyecto de carácter exclusivamente
            académico, desarrollado con fines educativos,
            demostrativos y de evaluación. No está destinado
            actualmente a operaciones comerciales reales.
          </p>

          <p>
            Los presentes términos y condiciones regulan el uso
            académico de TrabajITO, una plataforma web desarrollada
            por estudiantes de la carrera de Ingeniería en Sistemas Computacionales
            del Instituto Tecnológico de Oaxaca, como parte de la
            asignatura Gestión de Proyectos de Software.
          </p>

          <section>
            <h2>1. Objeto y finalidad de la plataforma</h2>

            <p>
              TrabajITO tiene como finalidad demostrar el funcionamiento
              de una plataforma digital que facilita la vinculación
              entre clientes y trabajadores que ofrecen servicios
              de oficio.
            </p>

            <p>
              Las funcionalidades de registro, búsqueda, contratación,
              perfiles profesionales, publicaciones y valoraciones
              están destinadas a actividades académicas, pruebas
              funcionales y demostraciones del sistema.
            </p>
          </section>

          <section>
            <h2>2. Registro y cuenta de usuario</h2>

            <p>
              Se recomienda utilizar información ficticia o datos
              destinados exclusivamente a pruebas académicas.
              Los usuarios deberán evitar proporcionar información
              personal innecesaria, confidencial o sensible.
            </p>

            <p>
              Cada usuario deberá proteger sus credenciales,
              utilizar una contraseña exclusiva para esta plataforma
              y evitar compartir el acceso a su cuenta.
            </p>
          </section>

          <section>
            <h2>3. Perfiles profesionales</h2>
            <p>
              Los usuarios interesados en ofrecer servicios
              podrán crear un perfil profesional, registrar
              sus oficios, disponibilidad, experiencia y
              certificados.
            </p>
            <p>
              La habilitación del perfil estará sujeta al
              proceso de revisión correspondiente. El registro
              de un certificado no implica su verificación
              automática.
            </p>
          </section>

          <section>
            <h2>4. Simulación de contratación de servicios</h2>

            <p>
              Las solicitudes y contrataciones realizadas dentro
              de TrabajITO tienen una finalidad académica y de
              demostración del funcionamiento del sistema.
            </p>

            <p>
              La plataforma no está destinada a formalizar
              contrataciones reales, realizar pagos, generar
              obligaciones comerciales ni garantizar la prestación
              efectiva de servicios.
            </p>
          </section>

          <section>
            <h2>5. Publicaciones y contenido</h2>
            <p>
              Los usuarios deberán contar con los derechos
              necesarios sobre las fotografías, videos,
              documentos y demás contenidos que incorporen
              a la plataforma.
            </p>
            <p>
              No se permite publicar contenido ilegal,
              engañoso, ofensivo o que vulnere la privacidad
              y los derechos de otras personas.
            </p>
          </section>

          <section>
            <h2>6. Uso responsable</h2>
            <ul>
              <li>No suplantar la identidad de otras personas.</li>
              <li>No proporcionar información falsa.</li>
              <li>No realizar solicitudes o valoraciones fraudulentas.</li>
              <li>No intentar acceder a cuentas o archivos ajenos.</li>
              <li>No interferir con la seguridad de la plataforma.</li>
            </ul>
          </section>

          <section>
            <h2>7. Reportes y administración</h2>
            <p>
              Los usuarios podrán reportar situaciones
              relacionadas con el uso indebido de la plataforma.
              Los administradores podrán revisar los reportes
              y aplicar las medidas correspondientes conforme
              a las políticas aprobadas.
            </p>
          </section>

          <section>
            <h2>8. Protección de datos personales</h2>
            <p>
              La información sobre el tratamiento de datos
              personales se describe en el{' '}
              <Link to="/aviso-de-privacidad">
                Aviso de privacidad
              </Link>.
            </p>
          </section>

          <section>
            <h2>9. Alcance y limitación de responsabilidad</h2>

            <p>
              TrabajITO se proporciona como un proyecto académico
              en desarrollo, por lo que puede presentar errores,
              interrupciones o modificaciones en sus funcionalidades.
            </p>

            <p>
              El equipo desarrollador no autoriza el uso de la
              plataforma para fines comerciales, transacciones
              económicas reales, actividades ilícitas o cualquier
              propósito distinto del académico establecido.
            </p>

            <p>
              En la medida permitida por la legislación aplicable,
              el equipo desarrollador no se hace responsable de
              las consecuencias derivadas del uso indebido de
              la plataforma o de actividades realizadas fuera
              de su finalidad académica.
            </p>

            <p>
              Lo anterior no excluye las responsabilidades
              que legalmente correspondan.
            </p>
          </section>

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

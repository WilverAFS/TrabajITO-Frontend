import { solicitud } from './apiClient.js'

// Reportes de perfiles profesionales y publicaciones (POST /reportes).
// tipo_objetivo: 'PERFIL' (id_objetivo = id_trabajador) o 'PUBLICACION'
// (id_objetivo = id_publicacion). Requiere sesión.
export function crearReporte(datos) {
  return solicitud('/reportes', {
    method: 'POST',
    data: datos,
    autenticado: true,
  })
}

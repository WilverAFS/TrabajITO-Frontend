import { solicitud } from './apiClient.js'

// Endpoints de administración de la cuenta autenticada.
export function obtenerMiCuenta({ signal } = {}) {
  return solicitud('/me', { signal, autenticado: true })
}

export function actualizarMiCuenta(datos) {
  return solicitud('/me', { method: 'PATCH', data: datos, autenticado: true })
}

export function cambiarMiContrasena(datos) {
  return solicitud('/me/password', { method: 'PATCH', data: datos, autenticado: true })
}

// Fotografía de perfil (POST /me/foto-perfil). Sube o reemplaza la foto:
// JPG, JPEG, PNG o WebP, máximo 5 MB. Devuelve la cuenta actualizada.
export function subirFotoPerfil(archivo) {
  const datos = new FormData()
  datos.append('foto', archivo)
  return solicitud('/me/foto-perfil', {
    method: 'POST',
    data: datos,
    autenticado: true,
  })
}

// Elimina la fotografía de perfil (DELETE /me/foto-perfil).
export function eliminarFotoPerfil() {
  return solicitud('/me/foto-perfil', { method: 'DELETE', autenticado: true })
}

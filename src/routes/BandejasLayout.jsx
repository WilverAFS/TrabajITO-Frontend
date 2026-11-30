
import { Outlet, useOutletContext } from 'react-router'

export default function BandejasLayout() {
  const { usuario, cerrarSesion } = useOutletContext()

  return <Outlet context={{ usuario, cerrarSesion }} />
}
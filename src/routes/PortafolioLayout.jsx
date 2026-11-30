import { Outlet, useOutletContext } from 'react-router'
import '../components/ui/Interfaz.css'

export default function PortafolioLayout() {
  const contexto = useOutletContext()
  return (
    <main className="pf-modulo">
      <Outlet context={contexto} />
    </main>
  )
}

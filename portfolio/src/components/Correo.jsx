import { useState } from 'react'

export default function Correo({ correo }) {
  const [estado, setEstado] = useState('')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(correo)
      setEstado('Correo copiado')
    } catch {
      setEstado('No se pudo copiar. Selecciona el correo y cópialo a mano.')
    }
    setTimeout(() => setEstado(''), 4000)
  }

  return (
    <div className="bloque-correo">
      <a className="correo" href={`mailto:${correo}`}>{correo}</a>
      <button type="button" className="boton boton-borde" onClick={copiar}>Copiar correo</button>
      <span role="status">{estado}</span>
    </div>
  )
}

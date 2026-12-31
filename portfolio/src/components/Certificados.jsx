import { certificados } from '../data/certificados.js'

export default function Certificados() {
  return (
    <section id="certificados" className="seccion contenedor">
      <h2>Certificados</h2>
      {certificados.length > 0 ? (
        <ul className="filas">
          {certificados.map((c) => (
            <li key={c.url + c.titulo} className="fila">
              <div>
                <h3>{c.titulo}</h3>
                <p className="suave">{c.emisor}</p>
              </div>
              <p className="suave">{c.fecha}</p>
              <a
                className="enlace"
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver certificado: ${c.titulo}`}
              >
                Ver certificado
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="aviso">
          <h3>Agrega aquí tu primer certificado</h3>
          <p>
            Abre <code>src/data/certificados.js</code> y copia el bloque de ejemplo. Este aviso solo
            lo ves tú: la sección se publica cuando la lista tenga al menos un certificado.
          </p>
        </div>
      )}
    </section>
  )
}

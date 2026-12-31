import foto from './assets/yo.webp'
import Certificados from './components/Certificados.jsx'
import { certificados } from './data/certificados.js'
import {
  perfil,
  practicas,
  proyectoPrincipal,
  proyectos,
  redes,
  tecnologias,
  trayectoria,
} from './data/contenido.js'

// En producción la sección aparece solo si hay certificados que mostrar.
const verCertificados = certificados.length > 0 || import.meta.env.DEV

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function App() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>

      <header className="barra">
        <nav className="contenedor" aria-label="Principal">
          <a href="#proyectos">Proyectos</a>
          <a href="#tecnologias">Tecnologías</a>
          <a href="#trayectoria">Trayectoria</a>
          {verCertificados && <a href="#certificados">Certificados</a>}
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="contenido">
        <section className="portada">
          <div className="portada-texto">
            <h1>{perfil.nombre}</h1>
            <p className="rol">{perfil.rol}</p>
            <div className="acciones">
              <a className="boton" href={perfil.cv} download>Descargar CV</a>
              <a className="boton boton-borde" href={`mailto:${perfil.correo}`}>Escribirme</a>
            </div>
          </div>
          <img
            className="portada-foto"
            src={foto}
            alt="Retrato de Elkin Guamán"
            width="720"
            height="962"
            fetchPriority="high"
          />
        </section>

        <section className="seccion contenedor sobre-mi">
          <h2>Sobre mí</h2>
          <div>
            {perfil.sobreMi.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
          </div>
        </section>

        <section id="proyectos" className="seccion contenedor">
          <h2>Proyectos</h2>

          <article className="principal">
            <div>
              <h3>{proyectoPrincipal.titulo}</h3>
              <p className="tipo">{proyectoPrincipal.tipo}</p>
              <p>{proyectoPrincipal.descripcion}</p>
              <a className="enlace" href={proyectoPrincipal.url} {...externo}>
                Ver el código de Cami-Bordados
              </a>
            </div>
            <ul className="modulos" aria-label="Módulos del sistema">
              {proyectoPrincipal.modulos.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </article>

          <ul className="filas">
            {proyectos.map((p) => (
              <li key={p.url} className="fila">
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.descripcion}</p>
                </div>
                <p className="suave">{p.tecnologias}</p>
                <a className="enlace" href={p.url} {...externo} aria-label={`Ver código: ${p.titulo}`}>
                  Ver código
                </a>
              </li>
            ))}
          </ul>

          <p className="practicas">
            <span>También publiqué mis prácticas de clase:</span>
            {practicas.map((p) => (
              <a key={p.url} className="enlace" href={p.url} {...externo}>{p.titulo}</a>
            ))}
          </p>
        </section>

        <section id="tecnologias" className="franja">
          <div className="seccion contenedor">
            <h2>Tecnologías</h2>
            <dl className="areas">
              {tecnologias.map((t) => (
                <div key={t.area}>
                  <dt>{t.area}</dt>
                  {t.lista.map((n) => <dd key={n}>{n}</dd>)}
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="trayectoria" className="seccion contenedor">
          <h2>Trayectoria</h2>
          <ol className="linea">
            {trayectoria.map((t) => (
              <li key={t.titulo}>
                <p className="suave">{t.fecha}</p>
                <div>
                  <h3>{t.titulo}</h3>
                  <p className="suave">{t.lugar}</p>
                  {t.detalle && <p>{t.detalle}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {verCertificados && <Certificados />}
      </main>

      <footer id="contacto" className="pie">
        <div className="contenedor">
          <h2>Contacto</h2>
          <a className="correo" href={`mailto:${perfil.correo}`}>{perfil.correo}</a>
          <ul>
            {redes.map((r) => (
              <li key={r.nombre}><a href={r.url} {...externo}>{r.nombre}</a></li>
            ))}
          </ul>
          <p>{perfil.ubicacion}</p>
        </div>
      </footer>
    </>
  )
}

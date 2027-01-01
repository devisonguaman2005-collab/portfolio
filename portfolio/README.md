# Portafolio de Elkin Guamán

Hecho con React y Vite.

```bash
npm install
npm run dev      # trabajar en local
npm run build    # generar la versión final en dist/
```

## Qué editar

- `src/data/certificados.js`: tus certificados.
- `src/data/contenido.js`: textos, proyectos, tecnologías, trayectoria y redes.
- `src/index.css`: los colores están al inicio del archivo.
- `public/Hoja_de_vida_Elkin_Guaman.pdf`: reemplázalo con el mismo nombre para actualizar el CV.

## Agregar un certificado

1. Guarda el PDF en `public/certificados/`.
2. Agrega un bloque a la lista de `src/data/certificados.js`:

```js
{
  titulo: 'Nombre del curso',
  emisor: 'Quién lo emitió',
  fecha: 'Marzo 2026',
  url: 'https://enlace-a-tu-certificado',       // botón "Ir al certificado"
  archivo: '/certificados/MiCertificado.pdf',   // botón "Descargar certificado"
},
```

La sección aparece en la web publicada cuando hay al menos un certificado.

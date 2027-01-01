// ============================================================
//  TUS CERTIFICADOS
// ============================================================
//  Copia el bloque de ejemplo dentro de la lista y cambia los datos.
//  El primero de la lista es el primero que se ve en la página.
//
//  "url" es la página del certificado (botón "Ir al certificado").
//  "archivo" es el PDF para el botón "Descargar certificado":
//  guárdalo en la carpeta public/certificados.
//  Si te falta uno de los dos, borra esa línea y su botón no aparece.
//
//  Ejemplo:
//
//  {
//    titulo: 'Nombre del curso',
//    emisor: 'Quién lo emitió',
//    fecha: 'Marzo 2026',
//    url: 'https://enlace-a-tu-certificado',
//    archivo: '/certificados/MiCertificado.pdf',
//  },
//
//  Mientras la lista esté vacía, los visitantes no ven esta sección.
//  Tú sí la ves al trabajar con "npm run dev".
// ============================================================

export const certificados = [
  {
    titulo: 'Python Essentials 1',
    emisor: 'Cisco, con OpenEDG Python Institute',
    fecha: 'Diciembre 2026',
    url: 'https://www.credly.com/badges/51854840-2ed3-437a-a06d-a981811f9d42/public_url',
    archivo: '/certificados/PythonEssentials1.pdf',
  },
  {
    titulo: 'Linux Unhatched',
    emisor: 'Cisco, con NDG',
    fecha: 'Noviembre 2026',
    url: 'https://www.credly.com/badges/2c84beb5-083f-4015-abf9-1e42e0b113d2/public_url',
    archivo: '/certificados/LinuxUnhatched.pdf',
  },
]

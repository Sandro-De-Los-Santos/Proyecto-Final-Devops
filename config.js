// ============================================================
//  EDITA SOLO ESTE ARCHIVO PARA PERSONALIZAR TU PAGINA
// ============================================================
module.exports = {
  estudiante: {
    nombre: 'Sandro S. de los Santos',
    matricula: '2025-1148',
  },
  curso: {
    nivel: 'Electiva 2',
    asignatura: 'DevOps',
  },
  examen: {
    titulo: 'Práctica Final DevOps',
    subtitulo: 'con GitHub',
  },
  proyecto: {
    nombre: 'hola-mundo-devops',
    descripcion:
      'Aplicación web "Hola Mundo" con CI/CD: cada push a GitHub instala dependencias, ejecuta las pruebas, publica la imagen en Docker Hub y despliega en Render.',
    // Cambia TU_USUARIO por tu usuario real. Mientras diga TU_USUARIO, el enlace no se muestra.
    repositorio: 'https://github.com/Sandro-De-Los-Santos/Proyecto-Final-Devops',
    dockerhub: 'https://hub.docker.com/r/sandrod21/hola-mundo-devops',
    version: '1.0.0',
  },
  pasos: [
    { titulo: 'Pruebas\nunitarias' },
    { titulo: 'Imagen en\nDocker Hub' },
    { titulo: 'Deploy en\nRender' },
  ],
};

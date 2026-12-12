# Practica Final DevOps - CI/CD con GitHub Actions

App web "Hola Mundo" en Node.js (Express) con prueba unitaria (Jest), Dockerfile y pipeline de GitHub Actions
que instala dependencias, ejecuta pruebas, sube la imagen a Docker Hub y despliega en Render.

---

## PERSONALIZACION DE LA PAGINA
La pagina es una sola pantalla de presentacion (diseño azul/negro/crema): "Hola Mundo", tu nombre y matricula,
y los 3 pasos del pipeline. Se genera desde `config.js`. Ahi cambias los textos sin tocar el diseño (`views/page.js`).

**Antes del Paso 3**, abre `config.js` y reemplaza `TU_USUARIO` en `repositorio` y `dockerhub` por tus usuarios
reales de GitHub y Docker Hub. Mientras diga `TU_USUARIO`, los botones de enlace no aparecen en la pagina.

Si cambias algo de `config.js`, corre `npm test` (las pruebas comparan tu nombre y matricula con lo que muestra la pagina).

---

## GUIA PASO A PASO

### Requisitos previos (cuentas gratis)
- GitHub: https://github.com
- Docker Hub: https://hub.docker.com
- Render: https://render.com (puedes entrar con tu cuenta de GitHub)
- Git instalado en tu PC. (Opcional: Node.js 20 y Docker Desktop para probar local.)

### Paso 1 - Probar local (opcional pero recomendado)
```bash
npm install
npm test
npm start          # abre http://localhost:3000
```

### Paso 2 - Crear el repositorio PUBLICO en GitHub
1. En GitHub: New repository -> nombre: `hola-mundo-devops` -> **Public**.
2. NO marques "Add a README" (ya tienes uno). Create repository.

### Paso 3 - Subir el codigo
Dentro de esta carpeta:
```bash
git init
git add .
git commit -m "Practica final DevOps"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/hola-mundo-devops.git
git push -u origin main
```
(El primer push fallara el deploy porque aun no hay secrets; es normal. Lo configuramos abajo y re-ejecutas.)

### Paso 4 - Docker Hub: crear token de acceso
1. Docker Hub -> tu avatar -> **Account settings** -> **Personal access tokens** -> Generate new token.
2. Permisos: **Read & Write**. Copia el token (solo se muestra una vez).
3. Anota tu **usuario** de Docker Hub.

### Paso 5 - Render: crear el servicio desde la imagen de Docker Hub
Primero necesitas que la imagen exista en Docker Hub:
1. Haz el Paso 6 (secrets de Docker) y re-ejecuta el workflow en GitHub (Actions -> el workflow -> Re-run all jobs).
   Los jobs `test` y `docker` deben salir en verde. El job `deploy` fallara hasta tener el hook; es normal.
2. En Render: **New +** -> **Web Service** -> **Existing Image**.
3. Image URL: `docker.io/TU_USUARIO_DOCKERHUB/hola-mundo-devops:latest`
   (si el repo de Docker Hub es publico no necesitas credenciales).
4. Nombre: `hola-mundo-devops`, plan **Free**, Create Web Service.
5. Cuando termine, copia la URL publica (algo como `https://hola-mundo-devops.onrender.com`). Esa es la que entregas.
6. En el servicio: **Settings** -> **Deploy Hook** -> copia la URL del hook.

### Paso 6 - Configurar los Secrets en GitHub
En tu repo: **Settings** -> **Secrets and variables** -> **Actions** -> **New repository secret**. Crea 3:

| Nombre | Valor |
|---|---|
| `DOCKERHUB_USERNAME` | tu usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | el token del Paso 4 |
| `RENDER_DEPLOY_HOOK_URL` | la URL del Deploy Hook del Paso 5 |

### Paso 7 - Ejecutar el pipeline completo
Haz cualquier cambio y push (o usa Re-run all jobs):
```bash
git commit --allow-empty -m "Disparar pipeline"
git push
```
En la pestana **Actions** deben aparecer 3 jobs en verde: `test` -> `docker` -> `deploy`.

### Paso 8 - Verificar
- Docker Hub: existe `TU_USUARIO/hola-mundo-devops` con tags `latest` y el SHA del commit.
- Render: abre tu URL; debe mostrar "Hola Mundo...". (El plan gratis tarda ~1 min en despertar.)

### Paso 9 - Entregar (20 pts)
Pega en la tarea:
- Enlace del repositorio publico: `https://github.com/TU_USUARIO/hola-mundo-devops`
- URL de la aplicacion en produccion: `https://hola-mundo-devops.onrender.com`

---

## Como cumple cada punto del enunciado
| Requisito | Donde esta |
|---|---|
| 1. Repo git con app web hola mundo | `app.js`, `server.js` |
| 2. Prueba unitaria | `app.test.js` (Jest + Supertest) |
| 3. Dockerfile | `Dockerfile` |
| 4. GitHub Actions al hacer push: instalar dependencias, ejecutar prueba, subir imagen a Docker Hub, publicar en produccion | `.github/workflows/ci-cd.yml` |

## Probar el contenedor local (opcional)
```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

## Problemas comunes
- **`denied: requested access to the resource is denied`** -> revisa `DOCKERHUB_USERNAME` / `DOCKERHUB_TOKEN` (token con permiso Write).
- **El job deploy falla con curl 404/401** -> el `RENDER_DEPLOY_HOOK_URL` esta mal copiado.
- **Render muestra la version vieja** -> confirma que la imagen usa el tag `latest` y que el hook se ejecuto.
- **La rama se llama `master`** -> cambia `branches: [main]` en el workflow o renombra con `git branch -M main`.

# Proyecto Backend 3

Entrega final del curso Backend 3 — Módulo de Mocking, generación de datos, tests funcionales y Dockerización.

## 🐳 Docker Hub

La imagen del proyecto está disponible en Docker Hub:

**[nelson094/proyecto-backend-3](https://hub.docker.com/r/nelson094/proyecto-backend-3)**

### Ejecutar con Docker

```bash
docker pull nelson094/proyecto-backend-3

docker run -d -p 8080:8080 \
  -e PORT=8080 \
  -e URI_DB=mongodb://tu-host:27017/backend3 \
  nelson094/proyecto-backend-3
```

### Construir la imagen localmente

```bash
docker build -t proyecto-backend-3 .
docker run -d -p 8080:8080 -e URI_DB=mongodb://tu-host:27017/backend3 proyecto-backend-3
```

---

## 📖 Documentación API (Swagger)

Con el servidor corriendo, accedé a la documentación interactiva en:

```
http://localhost:PORT/api-docs
```

---

## Endpoints

### Mocks (`/api/mocks`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/mockingpets` | Genera 100 mascotas mock (configurable con `?count=N`) |
| `GET` | `/mockingusers` | Genera 50 usuarios mock con contraseña encriptada |
| `POST` | `/generateData` | Recibe `{ users, pets }` y genera e inserta registros en la DB |

### Usuarios (`/api/users`) — Documentados con Swagger

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Obtener todos los usuarios |
| `POST` | `/` | Crear un usuario |
| `GET` | `/:uid` | Obtener un usuario por ID |
| `PUT` | `/:uid` | Actualizar un usuario |
| `DELETE` | `/:uid` | Eliminar un usuario |

### Mascotas (`/api/pets`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Obtener todas las mascotas |
| `POST` | `/` | Crear una mascota |
| `PUT` | `/:pid` | Actualizar una mascota |
| `DELETE` | `/:pid` | Eliminar una mascota |

### Adopciones (`/api/adoptions`) — Con tests funcionales

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Obtener todas las adopciones |
| `GET` | `/:aid` | Obtener una adopción por ID |
| `POST` | `/:uid/:pid` | Crear una adopción |

---

## 🧪 Tests

Ejecutar los tests funcionales de adopciones:

```bash
npm test
```

---

## Instalación

```bash
npm install
```

## Configuración

Crear un archivo `.env` basado en `.env.example`:

```
PORT=5000
URI_DB=mongodb://localhost:27017/backend3
SECRET_KEY=tuclavesecreta
```

## Ejecución

```bash
npm start
# o en modo desarrollo:
npm run dev
```

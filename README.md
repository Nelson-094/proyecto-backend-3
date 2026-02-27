# Proyecto Backend 3

Entrega del curso Backend 3 — Módulo de Mocking y generación de datos.

## Endpoints

### Mocks (`/api/mocks`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/mockingpets` | Genera 100 mascotas mock (configurable con `?count=N`) |
| `GET` | `/mockingusers` | Genera 50 usuarios mock con contraseña encriptada |
| `POST` | `/generateData` | Recibe `{ users, pets }` y genera e inserta registros en la DB |

### Usuarios (`/api/users`)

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

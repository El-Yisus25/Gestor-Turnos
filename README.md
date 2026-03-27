# Gestión de Turnos

Pequeña API REST con Express y MongoDB (Mongoose) para crear, listar y eliminar turnos.

## Requisitos

- Node.js 14+ (recomendado 18+)
- MongoDB local o MongoDB Atlas

## Estructura

- `gestionTurnos.js` - servidor principal
- `models/Turno.js` - modelo Mongoose
- `.env` - variables de entorno (no subir a GitHub)
- `package.json` - dependencias y scripts

## Variables de entorno

Crea en `c:\VSC-C\Aplicacion Web\App Gestion de Turnos\.env`:

```text
MONGODB_URI=mongodb+srv://<USUARIO>:<PASSWORD>@<CLUSTER>.mongodb.net/turnos?retryWrites=true&w=majority
# ó local:
# MONGODB_URI=mongodb://127.0.0.1:27017/turnos
```

## Instalación de dependencias

En la carpeta del proyecto:

```powershell
cd "C:\VSC-C\Aplicacion Web\App Gestion de Turnos"
npm install
```

## Scripts disponibles

En `package.json`:

- `npm start` → ejecuta `node gestionTurnos.js`
- `npm run dev` → ejecuta `nodemon gestionTurnos.js` (desarrollo)

## Ejecutar app

```powershell
cd "C:\VSC-C\Aplicacion Web\App Gestion de Turnos"
npm start
```

Salida esperada:

- `MongoDB conectado`
- `Servidor en puerto 3000`

## Endpoints

- `GET /turnos` → listar turnos
- `POST /turnos` → crear turno
  - body JSON: `{ "nombre": "Juan", "fecha": "2026-03-27T10:00:00.000Z", "descripcion": "Consulta" }`
- `DELETE /turnos/:id` → borrar turno

## Probar con curl

```powershell
curl -X POST http://localhost:3000/turnos -H "Content-Type: application/json" -d '{"nombre":"Juan","fecha":"2026-03-27T10:00:00.000Z","descripcion":"Prueba"}'

curl http://localhost:3000/turnos

curl -X DELETE http://localhost:3000/turnos/<ID>
```

## Notas

- No subir `.env` a repositorios públicos.
- Si usas MongoDB Atlas, agrega tu IP en Network Access desde el panel de Atlas.

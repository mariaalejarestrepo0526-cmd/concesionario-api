# 🚗 Concesionario API

Backend completo para el sistema de gestión de concesionario.  
Stack: **Node.js · Express · MySQL2 · Railway**

---

## Estructura del proyecto

```
concesionario-api/
├── db/
│   ├── mysql.js       # Pool de conexiones (reutilizable)
│   └── schema.sql     # Script de creación de BD y tablas
├── routes/
│   ├── vehiculos.js   # GET / POST / DELETE /vehiculos
│   ├── clientes.js    # GET / POST / DELETE /clientes
│   └── reservas.js    # GET (JOIN) / POST / DELETE /reservas
├── public/
│   ├── index.html     # Formularios del docente (o referencia)
│   └── script.js      # Lógica fetch() de los formularios
├── .env               # Variables locales (NO subir a GitHub)
├── .gitignore
├── index.js           # Servidor Express (punto de entrada)
└── package.json
```

---

## Rutas de la API

| Método | Ruta            | Descripción                         |
|--------|-----------------|-------------------------------------|
| GET    | /vehiculos      | Todos los vehículos                 |
| GET    | /vehiculos/:id  | Un vehículo por ID                  |
| POST   | /vehiculos      | Registrar vehículo                  |
| DELETE | /vehiculos/:id  | Eliminar vehículo                   |
| GET    | /clientes       | Todos los clientes                  |
| GET    | /clientes/:id   | Un cliente por ID                   |
| POST   | /clientes       | Registrar cliente                   |
| DELETE | /clientes/:id   | Eliminar cliente                    |
| GET    | /reservas       | Todas las reservas (con JOIN)       |
| POST   | /reservas       | Registrar reserva                   |
| DELETE | /reservas/:id   | Eliminar reserva                    |
| GET    | /health         | Health check del servidor           |

---

## ⚙️ Instalación local

### 1. Clonar el repo
```bash
git clone https://github.com/TU_USUARIO/concesionario-api.git
cd concesionario-api
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Crear la base de datos
En MySQL Workbench (o cualquier cliente MySQL):
```sql
-- Abrir y ejecutar el archivo:
db/schema.sql
```

### 4. Configurar variables de entorno
Editar `.env`:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=TU_PASSWORD
DB_NAME=concesionario
```

### 5. Iniciar el servidor
```bash
npm start
# o en modo desarrollo:
npm run dev
```
Abrir: **http://localhost:3000**

---

## 🚀 Despliegue en Railway

### Paso 1 – Subir a GitHub
1. Abre **GitHub Desktop** → *File → Add Local Repository* → selecciona la carpeta del proyecto.
2. Haz *commit* de todos los archivos (asegúrate que `.gitignore` excluye `node_modules` y `.env`).
3. Publica el repo en GitHub con *Publish repository*.

### Paso 2 – Crear proyecto en Railway
1. Entra a [railway.app](https://railway.app) → *Login with GitHub*.
2. Clic en **New Project → Deploy from GitHub repo**.
3. Selecciona el repositorio `concesionario-api`.

### Paso 3 – Añadir plugin MySQL
1. En el panel del proyecto → **+ New → Database → MySQL**.
2. Railway crea automáticamente las variables:
   `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE`.
3. Conéctate a esa BD desde un cliente externo y ejecuta `db/schema.sql`.

### Paso 4 – Variables de entorno
En *Settings → Variables*, agrega:
```
PORT=3000
```
(Las variables `MYSQL*` ya las inyecta el plugin de forma automática.)

### Paso 5 – Generar dominio público
*Settings → Networking → Generate Domain*  
Tu API quedará en: `https://concesionario-api-xxxx.up.railway.app`

### Paso 6 – Reemplazar URL en el HTML del docente
Si el HTML del docente tiene hardcodeado `http://localhost:3000`, cámbialo por la URL de Railway **o** usa el `script.js` incluido que detecta automáticamente `window.location.origin`.

---

## 🧪 Pruebas con Thunder Client

Importa la siguiente colección o crea las peticiones manualmente:

### POST /vehiculos
```json
{
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2023,
  "precio": 75000000,
  "color": "Blanco",
  "kilometraje": 0,
  "estado": "Nuevo"
}
```

### POST /clientes
```json
{
  "nombre": "Carlos Pérez",
  "email": "carlos@mail.com",
  "telefono": "3001234567",
  "ciudad": "Medellín"
}
```

### POST /reservas
```json
{
  "fecha_reserva": "2024-06-15",
  "tipo_transaccion": "Compra",
  "id_cliente": 1,
  "id_vehiculo": 1
}
```

---

## 📋 Entregables del proyecto

- [ ] Link del repositorio de GitHub
- [ ] Link de la API desplegada en Railway (`/health` debe retornar `{"status":"OK"}`)
- [ ] Capturas de Thunder Client con cada ruta (GET, POST, DELETE)
- [ ] El `index.html` del docente funcionando contra la API desplegada

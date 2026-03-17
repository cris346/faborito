# 📋 Módulo de Favoritos - Sistema de Empleos

Módulo independiente para gestionar favoritos de empleos con Express y MySQL.

## 🛠️ Tecnologías Usadas

- Node.js + Express
- MySQL (mysql2)
- CORS habilitado para red local

## 📁 Estructura del Proyecto

```
modulo-favoritos/
├── config/
│   └── db.js                    # Configuración MySQL
├── middlewares/
│   └── authMiddleware.js        # Middleware de autenticación (simulado)
├── routes/
│   └── favoritos.js             # Rutas del módulo
├── app.js                       # Servidor Express
├── database.sql                 # Script de base de datos
├── package.json
└── README.md
```

## 🚀 Instalación en Linux (Red Local)

### 1. Instalar Node.js (si no lo tienes)

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Verificar instalación
node --version
npm --version
```

### 2. Instalar MySQL (si no lo tienes)

```bash
# Ubuntu/Debian
sudo apt install mysql-server

# Iniciar MySQL
sudo systemctl start mysql
sudo systemctl enable mysql
```

### 3. Configurar la Base de Datos

```bash
# Conectar a MySQL
sudo mysql -u root -p

# Ejecutar el script SQL
mysql -u root -p < database.sql

# O copiarlo y pegarlo dentro de MySQL
```

### 4. Clonar/Copiar este proyecto a tu máquina Linux

```bash
# Navegar a la carpeta
cd /ruta/donde/guardaste/modulo-favoritos

# Instalar dependencias
npm install
```

### 5. Configurar la Conexión MySQL

Edita el archivo `config/db.js` y ajusta estos valores:

```javascript
const pool = mysql.createPool({
    host: 'localhost',     // O la IP de tu servidor MySQL
    user: 'root',          // Tu usuario
    password: 'tu_password', // Tu contraseña
    database: 'test_empleos',
    // ...
});
```

### 6. Iniciar el Servidor

```bash
# Modo normal
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

El servidor estará disponible en:
- `http://localhost:3000` (local)
- `http://TU_IP_LINUX:3000` (red local)

## 🔧 Obtener la IP de tu máquina Linux

```bash
# Ver tu IP local
ip addr show

# O más simple
hostname -I
```

Ejemplo: si tu IP es `192.168.1.100`, accede desde otra PC con:
`http://192.168.1.100:3000`

## 📡 Endpoints Disponibles

### 1. **POST** `/api/favoritos`
Guardar un empleo favorito

**Body (JSON):**
```json
{
  "id_empleo": "EMP123",
  "titulo_empleo": "Desarrollador Backend",
  "empresa": "Mi Empresa S.A."
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Empleo guardado en favoritos",
  "data": {
    "id": 1,
    "id_usuario": 1,
    "id_empleo": "EMP123",
    "titulo_empleo": "Desarrollador Backend",
    "empresa": "Mi Empresa S.A."
  }
}
```

### 2. **GET** `/api/favoritos/:id_usuario`
Ver los favoritos de un usuario

**Ejemplo:** `/api/favoritos/1`

**Respuesta (200):**
```json
{
  "success": true,
  "total": 2,
  "data": [
    {
      "id": 1,
      "id_empleo": "EMP123",
      "titulo_empleo": "Desarrollador Backend",
      "empresa": "Mi Empresa S.A.",
      "fecha_guardado": "2025-03-15T10:30:00.000Z"
    }
  ]
}
```

### 3. **DELETE** `/api/favoritos/:id`
Eliminar un favorito

**Ejemplo:** `/api/favoritos/1`

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Favorito eliminado correctamente"
}
```

## 🧪 Probar con Postman o cURL

### Guardar favorito:
```bash
curl -X POST http://192.168.1.100:3000/api/favoritos \
  -H "Content-Type: application/json" \
  -d '{
    "id_empleo": "EMP999",
    "titulo_empleo": "Analista de Datos",
    "empresa": "DataCorp"
  }'
```

### Ver favoritos:
```bash
curl http://192.168.1.100:3000/api/favoritos/1
```

### Eliminar favorito:
```bash
curl -X DELETE http://192.168.1.100:3000/api/favoritos/1
```

## 🔐 Sobre el Middleware de Autenticación

El archivo `middlewares/authMiddleware.js` actualmente **simula** la autenticación.

Cuando integres con tu equipo:
1. Reemplázalo con el middleware real del Módulo 1
2. Este debe validar el token JWT y extraer el `id_usuario`

## 🔥 Firewall (si no puedes acceder desde otra PC)

```bash
# Ubuntu/Debian
sudo ufw allow 3000/tcp
sudo ufw reload

# O desactivar temporalmente para pruebas
sudo ufw disable
```

## ⚠️ Notas Importantes

- El middleware actual simula que el `id_usuario` siempre es `1`
- En producción, reemplázalo con validación JWT real
- CORS está habilitado para todas las solicitudes (cambiar en producción)
- La base de datos incluye datos de prueba opcionales

## 🤝 Integración con el Proyecto Principal

Cuando tu equipo integre todo:

1. Copia el archivo `routes/favoritos.js` al proyecto principal
2. Reemplaza el `authMiddleware.js` con el del Módulo 1
3. Ajusta la conexión a la base de datos principal
4. Monta las rutas en el app principal:

```javascript
const favoritosRoutes = require('./routes/favoritos');
app.use('/api/favoritos', favoritosRoutes);
```

---

**Hecho con ❤️ por Alexis**

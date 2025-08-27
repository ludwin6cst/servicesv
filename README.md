# ServiceSv - Aplicación de Servicios

Esta es una aplicación móvil desarrollada con React Native y Expo para conectar proveedores de servicios con usuarios.

## Configuración del Proyecto

### 1. Configuración del Backend

1. Navega al directorio del backend:
```bash
cd backend-auth
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea un archivo `.env` en el directorio `backend-auth` con la siguiente configuración:
```env
MONGODB_URI=mongodb://localhost:27017/servicesv
JWT_SECRET=tu_secreto_jwt_aqui
PORT=5000
```

4. Inicia el servidor:
```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

### 2. Configuración del Frontend

1. En el directorio raíz del proyecto, instala las dependencias:
```bash
npm install
```

2. Configura la URL del servidor:
   - Abre el archivo `config/api.js`
   - Cambia la IP `192.168.1.192` por la IP de tu servidor backend
   - Si estás ejecutando en el mismo dispositivo, usa `localhost` o `127.0.0.1`

3. Inicia la aplicación:
```bash
npm start
```

## Funcionalidades Implementadas

### Autenticación
- ✅ Registro de usuarios
- ✅ Inicio de sesión
- ✅ Obtención de datos del usuario desde la base de datos

### Wizard de Proveedor
- ✅ Paso 1: Información básica del proveedor
- ✅ Obtención automática de datos del usuario desde la BD
- ✅ Validación de formularios
- ✅ Interfaz de usuario moderna y responsiva

### Endpoints del Backend
- `POST /api/auth/register` - Registro de usuarios
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/user/:userId` - Obtener datos del usuario por ID

## Estructura del Proyecto

```
ServiceSv/
├── backend-auth/          # Servidor backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── components/            # Componentes reutilizables
├── config/               # Configuración de la API
├── screens/              # Pantallas de la aplicación
└── assets/               # Recursos estáticos
```

## Notas Importantes

1. **IP del Servidor**: Asegúrate de cambiar la IP en `config/api.js` para que coincida con la IP de tu servidor backend.

2. **Base de Datos**: La aplicación requiere MongoDB. Asegúrate de tener MongoDB instalado y ejecutándose.

3. **Red**: Si estás ejecutando en un dispositivo físico, asegúrate de que tanto el dispositivo como el servidor estén en la misma red.

## Próximas Funcionalidades

- [ ] Paso 2 del wizard de proveedor
- [ ] Paso 3 del wizard de proveedor
- [ ] Dashboard de proveedor
- [ ] Dashboard de usuario
- [ ] Búsqueda de servicios
- [ ] Sistema de calificaciones
- [ ] Chat entre usuarios y proveedores


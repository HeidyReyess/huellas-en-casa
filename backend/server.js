const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Cargar variables de entorno
dotenv.config();

const conectarDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// En Render el servidor está detrás de un proxy: así req.protocol es "https"
// y las URLs de las fotos subidas salen con https
app.set('trust proxy', 1);

// Configuración de CORS: el frontend en localhost:3000 y, cuando está publicado,
// la dirección de Vercel que viene en FRONTEND_URL (se pueden poner varias separadas por coma)
const origenesPermitidos = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  ...(process.env.FRONTEND_URL || '').split(',').map((url) => url.trim().replace(/\/$/, '')).filter(Boolean)
];
app.use(
  cors({
    origin: (origin, callback) => {
      // Permitir peticiones sin origin (como Postman o curl) o de los orígenes configurados
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Bloqueado por política CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Middleware para parsear JSON en el cuerpo de las peticiones
app.use(express.json());

// Ruta de estado general de la API
app.get('/', (req, res) => {
  res.json({
    proyecto: 'Huellas en Casa - Backend API',
    version: '1.0.0',
    estado: 'Servidor operativo 🐾'
  });
});

// Rutas de la API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/mascotas', require('./routes/mascotas'));
app.use('/api/solicitudes', require('./routes/solicitudes'));
app.use('/api/subidas', require('./routes/subidas'));
app.use('/api/mensajes', require('./routes/mensajes'));
app.use('/api/chat', require('./routes/chat'));

// Fotos subidas desde el formulario del admin
app.use('/uploads', express.static(require('path').join(__dirname, 'uploads')));

// Manejador para rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    mensaje: `La ruta ${req.method} ${req.originalUrl} no fue encontrada en este servidor.`
  });
});

// Manejador global de errores
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err);
  const status = err.status || 500;
  res.status(status).json({
    mensaje: err.message || 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Conectar a MongoDB y levantar servidor solo si se ejecuta directamente este archivo
if (require.main === module) {
  conectarDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Servidor de Huellas en Casa corriendo en el puerto ${PORT}`);
        console.log(`URL local: http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Error crítico al conectar a MongoDB:', err.message);
    });
}

module.exports = app;

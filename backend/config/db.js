const mongoose = require('mongoose');

// Dirección de la base de datos (viene del archivo .env)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/huellas_en_casa';

// Conecta a MongoDB. Devuelve una promesa para que server.js
// solo levante el servidor cuando la conexión esté lista.
const conectarDB = async () => {
  await mongoose.connect(MONGO_URI);
  // Se tapa el usuario y la contraseña para que no queden en los logs
  const uriSegura = MONGO_URI.replace(/\/\/[^@]*@/, '//***@');
  console.log(`Conectado exitosamente a MongoDB en ${uriSegura}`);
};

module.exports = conectarDB;

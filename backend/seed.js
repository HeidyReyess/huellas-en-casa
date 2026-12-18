const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Usuario = require('./models/Usuario');
const Mascota = require('./models/Mascota');

// Cargar variables de entorno
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/huellas_en_casa';

// Datos iniciales de mascotas provenientes de datos.js
const MASCOTAS_INICIALES = [
  {
    nombre: "Luna",
    tipo: "Perro",
    raza: "Mestiza",
    edadCategoria: "Cachorro",
    edadTexto: "4 meses",
    tamano: "Mediano",
    sexo: "Hembra",
    ciudad: "Neiva",
    descripcion: "Luna es juguetona y muy sociable con otros perros. Le encanta correr en espacios abiertos y aprende comandos rápido.",
    color: "#E2A33D",
    foto: "/img/mascotas/Luna.jpg",
    fotos: [],
    caracteristicas: ["Sociable", "Activa", "Juguetona"],
    disponible: true
  },
  {
    nombre: "Rocky",
    tipo: "Perro",
    raza: "Criollo",
    edadCategoria: "Cachorro",
    edadTexto: "2 meses",
    tamano: "Pequeño",
    sexo: "Macho",
    ciudad: "Neiva",
    descripcion: "Rocky fue rescatado hace poco. Está en proceso de sociabilización, necesita paciencia y cariño.",
    color: "#E2A33D",
    foto: "/img/mascotas/Rocky.jpg",
    fotos: [],
    caracteristicas: ["Tranquila", "Cariñosa"],
    disponible: true
  },
  {
    nombre: "Bella",
    tipo: "Perro",
    raza: "Pastor Mestizo",
    edadCategoria: "Adulto",
    edadTexto: "2 años",
    tamano: "Grande",
    sexo: "Hembra",
    ciudad: "Neiva",
    descripcion: "Bella es muy activa, ideal para alguien que le guste hacer ejercicio o salir a caminar largas distancias.",
    color: "#E2A33D",
    foto: "/img/mascotas/Bella.jpg",
    fotos: [
      "/img/mascotas/bella-1.jpg",
      "/img/mascotas/bella-2.jpg",
      "/img/mascotas/bella-3.jpg"
    ],
    caracteristicas: ["Activa", "Sociable"],
    disponible: true
  },
  {
    nombre: "Simón",
    tipo: "Gato",
    raza: "Siamés",
    edadCategoria: "Senior",
    edadTexto: "8 años",
    tamano: "Mediano",
    sexo: "Macho",
    ciudad: "Neiva",
    descripcion: "Simón es tranquilo y busca un hogar calmado. Ya fue esterilizado y tiene todas sus vacunas al día.",
    color: "#6E8F73",
    foto: "/img/mascotas/Simon.jpg",
    fotos: [
      "/img/mascotas/simon-1.jpg",
      "/img/mascotas/simon-2.jpg",
      "/img/mascotas/simon-3.jpg"
    ],
    caracteristicas: ["Tranquila", "Ideal apartamento"],
    disponible: true
  },
  {
    nombre: "Tom",
    tipo: "Gato",
    raza: "Persa Mestizo",
    edadCategoria: "Cachorro",
    edadTexto: "5 meses",
    tamano: "Pequeño",
    sexo: "Macho",
    ciudad: "Neiva",
    descripcion: "Tom es curioso y juguetón todo el día. Se adapta bien a apartamentos y le gusta trepar.",
    color: "#6E8F73",
    foto: "/img/mascotas/Tom.jpg",
    fotos: [],
    caracteristicas: ["Juguetona", "Ideal apartamento"],
    disponible: true
  },
  {
    nombre: "Coco",
    tipo: "Conejo",
    raza: "Enano",
    edadCategoria: "Joven",
    edadTexto: "10 meses",
    tamano: "Pequeño",
    sexo: "Hembra",
    ciudad: "Neiva",
    descripcion: "Coco vive bien en espacios pequeños. Necesita una jaula amplia y acceso diario para moverse libremente.",
    color: "#B37FE0",
    foto: "/img/mascotas/coco.jpg",
    fotos: [],
    caracteristicas: ["Tranquila", "Ideal apartamento"],
    disponible: true
  }
];

async function ejecutarSeed() {
  try {
    console.log(`Conectando a MongoDB en ${MONGO_URI}...`);
    await mongoose.connect(MONGO_URI);
    console.log('Conexión establecida con éxito.');

    // 1. Crear el admin admin@huellas.com / Admin123 si no existe
    const adminEmail = 'admin@huellas.com';
    const adminExistente = await Usuario.findOne({ email: adminEmail });

    if (!adminExistente) {
      const nuevoAdmin = new Usuario({
        nombre: 'Administrador Huellas',
        email: adminEmail,
        password: 'Admin123',
        rol: 'admin'
      });
      await nuevoAdmin.save();
      console.log('✓ Usuario Administrador creado: admin@huellas.com / Admin123');
    } else {
      console.log('ℹ El usuario Administrador ya existe. No se duplicó.');
    }

    // 2. Cargar las mascotas de datos.js solo si la colección está vacía
    const conteoMascotas = await Mascota.countDocuments();
    if (conteoMascotas === 0) {
      await Mascota.insertMany(MASCOTAS_INICIALES);
      console.log(`✓ Se insertaron ${MASCOTAS_INICIALES.length} mascotas iniciales desde datos.js.`);
    } else {
      console.log(`ℹ La colección de mascotas ya contiene ${conteoMascotas} registros. No se modificó.`);
    }

    console.log('Seed completado con éxito sin borrar datos existentes.');
  } catch (error) {
    console.error('Error durante la ejecución del seed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Conexión a MongoDB cerrada.');
    process.exit(0);
  }
}

ejecutarSeed();

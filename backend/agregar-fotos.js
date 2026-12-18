const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Mascota = require('./models/Mascota');

dotenv.config({ path: path.join(__dirname, '.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/huellas_en_casa';
const DIR_IMAGENES = path.resolve(__dirname, '../frontend/public/img/mascotas');

const MASCOTAS_OBJETIVO = [
  { nombre: 'Luna', prefijo: 'luna' },
  { nombre: 'Rocky', prefijo: 'rocky' },
  { nombre: 'Bella', prefijo: 'bella' },
  { nombre: 'Simón', prefijo: 'simon' },
  { nombre: 'Tom', prefijo: 'tom' },
  { nombre: 'Coco', prefijo: 'coco' }
];

async function agregarFotos() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Conectado a MongoDB.\n');

    for (const item of MASCOTAS_OBJETIVO) {
      const existentes = [];
      const faltantes = [];

      for (const n of [1, 2, 3]) {
        const archivo = `${item.prefijo}-${n}.jpg`;
        const rutaCompleta = path.join(DIR_IMAGENES, archivo);
        if (fs.existsSync(rutaCompleta)) {
          existentes.push(`/img/mascotas/${archivo}`);
        } else {
          faltantes.push(archivo);
        }
      }

      const mascota = await Mascota.findOne({
        nombre: item.nombre,
        eliminada: { $ne: true }
      });

      if (!mascota) {
        console.log(`${item.nombre}: no encontrada en MongoDB (faltan: ${faltantes.length > 0 ? faltantes.join(', ') : 'ninguna'})`);
        continue;
      }

      const actuales = Array.isArray(mascota.fotos) ? mascota.fotos : [];
      const fotosFinales = [...new Set([...actuales, ...existentes])];

      await Mascota.updateOne(
        { _id: mascota._id },
        { $set: { fotos: fotosFinales } }
      );

      const textoFaltantes = faltantes.length > 0 ? faltantes.join(', ') : 'ninguna';
      console.log(`${item.nombre}: ${fotosFinales.length} foto(s) guardada(s) [${fotosFinales.join(', ') || 'ninguna'}] | Faltan: ${textoFaltantes}`);
    }
  } catch (error) {
    console.error('Error al agregar fotos:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

agregarFotos();

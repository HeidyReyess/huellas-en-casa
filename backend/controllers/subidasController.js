/**
 * CONTROLADOR: subidas
 * Recibe la foto (con multer), la guarda en uploads/mascotas y devuelve su URL.
 */
const path = require('path');
const fs = require('fs');
const multer = require('multer');

// Carpeta donde se guardan las fotos subidas
const CARPETA = path.join(__dirname, '..', 'uploads', 'mascotas');
fs.mkdirSync(CARPETA, { recursive: true });

const EXTENSIONES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const almacenamiento = multer.diskStorage({
  destination: (req, file, cb) => cb(null, CARPETA),
  filename: (req, file, cb) => {
    // Nombre seguro: fecha + número al azar + extensión según el tipo real
    const nombre = `${Date.now()}-${Math.round(Math.random() * 1e6)}${EXTENSIONES[file.mimetype]}`;
    cb(null, nombre);
  }
});

const subir = multer({
  storage: almacenamiento,
  limits: { fileSize: 5 * 1024 * 1024 }, // máximo 5 MB
  fileFilter: (req, file, cb) => {
    if (EXTENSIONES[file.mimetype]) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten imágenes JPG, PNG, WEBP o GIF.'));
    }
  }
}).single('imagen');

/**
 * POST /api/subidas (Solo Admin)
 * Recibe una imagen (campo "imagen") y devuelve la URL para guardarla en la mascota.
 */
const subirImagen = (req, res) => {
  subir(req, res, (err) => {
    if (err) {
      const mensaje =
        err.code === 'LIMIT_FILE_SIZE'
          ? 'La imagen pesa más de 5 MB.'
          : err.message || 'No se pudo subir la imagen.';
      return res.status(400).json({ mensaje });
    }

    if (!req.file) {
      return res.status(400).json({ mensaje: 'No se recibió ninguna imagen.' });
    }

    const ruta = `${req.protocol}://${req.get('host')}/uploads/mascotas/${req.file.filename}`;
    res.status(201).json({ mensaje: 'Imagen subida con éxito.', ruta });
  });
};

module.exports = {
  subirImagen
};

/**
 * RUTAS: mascotas
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/mascotasController.js
 */
const express = require('express');
const router = express.Router();
const { verificarToken, soloRol } = require('../middleware/auth');
const {
  listarMascotas,
  obtenerMascota,
  crearMascota,
  actualizarMascota,
  eliminarMascota
} = require('../controllers/mascotasController');

// GET /api/mascotas (Público)
router.get('/', listarMascotas);

// GET /api/mascotas/:id (Público)
router.get('/:id', obtenerMascota);

// POST /api/mascotas (Solo Admin)
router.post('/', verificarToken, soloRol('admin'), crearMascota);

// PUT /api/mascotas/:id (Solo Admin)
router.put('/:id', verificarToken, soloRol('admin'), actualizarMascota);

// DELETE /api/mascotas/:id (Solo Admin)
router.delete('/:id', verificarToken, soloRol('admin'), eliminarMascota);

module.exports = router;

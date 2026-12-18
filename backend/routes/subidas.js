/**
 * RUTAS: subidas
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/subidasController.js
 */
const express = require('express');
const router = express.Router();
const { verificarToken, soloRol } = require('../middleware/auth');
const { subirImagen } = require('../controllers/subidasController');

// POST /api/subidas (Admin: fotos de mascotas / Adoptante: foto del espacio)
router.post('/', verificarToken, soloRol('admin', 'adoptante'), subirImagen);

module.exports = router;

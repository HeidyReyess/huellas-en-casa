/**
 * RUTAS: mensajes
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/mensajesController.js
 */
const express = require('express');
const router = express.Router();
const { verificarToken, soloRol } = require('../middleware/auth');
const {
  crearMensaje,
  listarMensajes,
  marcarLeido,
  eliminarMensaje
} = require('../controllers/mensajesController');

// POST /api/mensajes (Público) - formulario de Contacto
router.post('/', crearMensaje);

// GET /api/mensajes (Solo Admin)
router.get('/', verificarToken, soloRol('admin'), listarMensajes);

// PUT /api/mensajes/:id (Solo Admin) - marcar como leído
router.put('/:id', verificarToken, soloRol('admin'), marcarLeido);

// DELETE /api/mensajes/:id (Solo Admin)
router.delete('/:id', verificarToken, soloRol('admin'), eliminarMensaje);

module.exports = router;

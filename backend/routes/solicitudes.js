/**
 * RUTAS: solicitudes
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/solicitudesController.js
 */
const express = require('express');
const router = express.Router();
const { verificarToken, soloRol } = require('../middleware/auth');
const {
  crearSolicitud,
  listarSolicitudes,
  responderSolicitud,
  reanalizarSolicitud,
  misSolicitudes
} = require('../controllers/solicitudesController');

// POST /api/solicitudes (Solo Adoptante)
router.post('/', verificarToken, soloRol('adoptante'), crearSolicitud);

// GET /api/solicitudes/mias (Solo Adoptante) - sus propias solicitudes
router.get('/mias', verificarToken, soloRol('adoptante'), misSolicitudes);

// GET /api/solicitudes (Solo Admin)
router.get('/', verificarToken, soloRol('admin'), listarSolicitudes);

// PUT /api/solicitudes/:id (Solo Admin)
router.put('/:id', verificarToken, soloRol('admin'), responderSolicitud);

// POST /api/solicitudes/:id/analizar (Solo Admin) - volver a analizar con IA
router.post('/:id/analizar', verificarToken, soloRol('admin'), reanalizarSolicitud);

module.exports = router;

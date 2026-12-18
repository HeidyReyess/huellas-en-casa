/**
 * RUTAS: auth
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/authController.js
 */
const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middleware/auth');
const {
  registrar,
  iniciarSesion,
  obtenerPerfil
} = require('../controllers/authController');

// POST /api/auth/registro (Público)
router.post('/registro', registrar);

// POST /api/auth/login (Público)
router.post('/login', iniciarSesion);

// GET /api/auth/perfil (Privado)
router.get('/perfil', verificarToken, obtenerPerfil);

module.exports = router;

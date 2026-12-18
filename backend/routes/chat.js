/**
 * RUTAS: chat (Huellitas)
 * Solo definen la URL, el método HTTP y los permisos.
 * La lógica está en controllers/chatController.js
 */
const express = require('express');
const router = express.Router();
const { conversar } = require('../controllers/chatController');

// POST /api/chat (Público) - el chatbot le pregunta a la IA
router.post('/', conversar);

module.exports = router;

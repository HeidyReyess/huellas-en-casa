/**
 * CONTROLADOR: chat (Huellitas)
 * Recibe la conversación del chatbot, busca las mascotas disponibles
 * y le pide la respuesta a la IA.
 */
const Mascota = require('../models/Mascota');
const { responderChat } = require('../servicios/chatIA');

const MAX_MENSAJES = 10; // solo se envían los últimos 10 mensajes a la IA
const MAX_LARGO = 500; // máximo de caracteres por mensaje

// POST /api/chat
const conversar = async (req, res) => {
  try {
    const { mensajes } = req.body;

    if (!Array.isArray(mensajes) || mensajes.length === 0) {
      return res.status(400).json({ mensaje: 'Debes enviar la conversación.' });
    }

    // Limpiar la conversación: solo rol y texto, con límite de tamaño
    const conversacion = mensajes
      .slice(-MAX_MENSAJES)
      .filter((m) => m && typeof m.texto === 'string' && m.texto.trim())
      .map((m) => ({
        rol: m.rol === 'assistant' ? 'assistant' : 'user',
        texto: m.texto.trim().slice(0, MAX_LARGO)
      }));

    const ultimo = conversacion[conversacion.length - 1];
    if (!ultimo || ultimo.rol !== 'user') {
      return res.status(400).json({ mensaje: 'El último mensaje debe ser una pregunta.' });
    }

    const mascotas = await Mascota.find({ disponible: true, eliminada: { $ne: true } })
      .select('nombre tipo tipoOtro raza edadTexto edadCategoria tamano sexo ciudad caracteristicas descripcion')
      .lean();

    const respuesta = await responderChat(conversacion, mascotas);

    if (!respuesta) {
      // El frontend usará las respuestas fijas de respaldo
      return res.status(503).json({ mensaje: 'El asistente con IA no está disponible.' });
    }

    res.json({ respuesta });
  } catch (error) {
    console.error('Error en el chat:', error);
    res.status(500).json({ mensaje: 'Error en el chat.' });
  }
};

module.exports = { conversar };

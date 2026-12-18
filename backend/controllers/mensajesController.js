/**
 * CONTROLADOR: mensajes
 * Mensajes del formulario de Contacto.
 */
const mongoose = require('mongoose');
const Mensaje = require('../models/Mensaje');

const esIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * POST /api/mensajes (Público)
 * Guarda un mensaje enviado desde la página Contacto.
 */
const crearMensaje = async (req, res) => {
  try {
    const { nombre, correo, telefono, asunto, mensaje } = req.body;

    if (!nombre || !correo || !mensaje) {
      return res.status(400).json({
        mensaje: 'El nombre, el correo y el mensaje son obligatorios.'
      });
    }

    const nuevoMensaje = new Mensaje({
      nombre: String(nombre).trim(),
      correo: String(correo).trim(),
      telefono: telefono ? String(telefono).trim() : '',
      asunto: asunto || '',
      mensaje: String(mensaje).trim()
    });

    await nuevoMensaje.save();

    return res.status(201).json({
      mensaje: '¡Mensaje enviado! Te responderemos pronto.',
      datos: nuevoMensaje
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ mensaje: mensajes.join('. ') });
    }
    console.error('Error al guardar mensaje:', error);
    return res.status(500).json({
      mensaje: 'No se pudo enviar el mensaje.',
      error: error.message
    });
  }
};

/**
 * GET /api/mensajes (Solo Admin)
 * Lista todos los mensajes, los más recientes primero.
 */
const listarMensajes = async (req, res) => {
  try {
    const mensajes = await Mensaje.find().sort({ createdAt: -1 });
    return res.json(mensajes);
  } catch (error) {
    console.error('Error al listar mensajes:', error);
    return res.status(500).json({
      mensaje: 'Error al consultar los mensajes.',
      error: error.message
    });
  }
};

/**
 * PUT /api/mensajes/:id (Solo Admin)
 * Marca un mensaje como leído o no leído.
 */
const marcarLeido = async (req, res) => {
  try {
    const { id } = req.params;
    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Mensaje no encontrado.' });
    }

    const msg = await Mensaje.findById(id);
    if (!msg) {
      return res.status(404).json({ mensaje: 'Mensaje no encontrado.' });
    }

    msg.leido = req.body.leido !== undefined ? Boolean(req.body.leido) : true;
    await msg.save();

    return res.json({ mensaje: 'Mensaje actualizado.', datos: msg });
  } catch (error) {
    console.error('Error al actualizar mensaje:', error);
    return res.status(500).json({
      mensaje: 'Error al actualizar el mensaje.',
      error: error.message
    });
  }
};

/**
 * DELETE /api/mensajes/:id (Solo Admin)
 * Elimina un mensaje.
 */
const eliminarMensaje = async (req, res) => {
  try {
    const { id } = req.params;
    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Mensaje no encontrado.' });
    }

    const eliminado = await Mensaje.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Mensaje no encontrado.' });
    }

    return res.json({ mensaje: 'Mensaje eliminado.', id });
  } catch (error) {
    console.error('Error al eliminar mensaje:', error);
    return res.status(500).json({
      mensaje: 'Error al eliminar el mensaje.',
      error: error.message
    });
  }
};

module.exports = {
  crearMensaje,
  listarMensajes,
  marcarLeido,
  eliminarMensaje
};

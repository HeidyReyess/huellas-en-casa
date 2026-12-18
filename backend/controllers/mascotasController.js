/**
 * CONTROLADOR: mascotas
 * Contiene la lógica (qué hace cada petición). Las rutas solo lo llaman.
 */
const mongoose = require('mongoose');
const Mascota = require('../models/Mascota');
const Solicitud = require('../models/Solicitud');

/**
 * Validador auxiliar para IDs de MongoDB
 */
const esIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * Valida y normaliza un arreglo de rutas de fotos (solo strings no vacíos)
 */
const normalizarFotos = (valor) => {
  if (!Array.isArray(valor)) return [];
  return valor
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
};

/**
 * GET /api/mascotas (Público)
 * Lista todas las mascotas disponibles y activas, con opción de filtros por query params.
 */
const listarMascotas = async (req, res) => {
  try {
    const { tipo, edadCategoria, tamano, sexo, ciudad, disponible } = req.query;

    const filtro = { eliminada: { $ne: true } };

    if (tipo && tipo !== 'Todos') filtro.tipo = tipo;
    if (edadCategoria && edadCategoria !== 'Todas') filtro.edadCategoria = edadCategoria;
    if (tamano && tamano !== 'Todos') filtro.tamano = tamano;
    if (sexo && sexo !== 'Todos') filtro.sexo = sexo;
    if (ciudad) filtro.ciudad = new RegExp(ciudad, 'i');
    if (disponible !== undefined) filtro.disponible = disponible === 'true';

    const mascotas = await Mascota.find(filtro).sort({ createdAt: -1 });
    return res.json(mascotas);
  } catch (error) {
    console.error('Error al listar mascotas:', error);
    return res.status(500).json({
      mensaje: 'Error al obtener la lista de mascotas.',
      error: error.message
    });
  }
};

/**
 * GET /api/mascotas/:id (Público)
 * Obtiene el detalle de una mascota por su ID.
 */
const obtenerMascota = async (req, res) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    const mascota = await Mascota.findOne({ _id: id, eliminada: { $ne: true } });
    if (!mascota) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    return res.json(mascota);
  } catch (error) {
    console.error('Error al obtener mascota:', error);
    return res.status(500).json({
      mensaje: 'Error al obtener los detalles de la mascota.',
      error: error.message
    });
  }
};

/**
 * POST /api/mascotas (Solo Admin)
 * Agrega una nueva mascota al catálogo.
 */
const crearMascota = async (req, res) => {
  try {
    const {
      nombre,
      tipo,
      tipoOtro,
      raza,
      edadCategoria,
      edadTexto,
      tamano,
      sexo,
      ciudad,
      descripcion,
      color,
      foto,
      fotos,
      caracteristicas,
      disponible
    } = req.body;

    if (!nombre || !raza || !edadTexto || !descripcion || !sexo) {
      return res.status(400).json({
        mensaje: 'Los campos nombre, raza, edadTexto, sexo y descripción son obligatorios.'
      });
    }

    const nuevaMascota = new Mascota({
      nombre: nombre.trim(),
      tipo: tipo || 'Perro',
      tipoOtro: tipo === 'Otro' && tipoOtro ? String(tipoOtro).trim() : '',
      raza: raza.trim(),
      edadCategoria: edadCategoria || 'Adulto',
      edadTexto: edadTexto.trim(),
      tamano: tamano || 'Mediano',
      sexo,
      ciudad: ciudad ? ciudad.trim() : 'Neiva',
      descripcion: descripcion.trim(),
      color: color || '#E2A33D',
      foto: foto || '',
      fotos: normalizarFotos(fotos),
      caracteristicas: Array.isArray(caracteristicas) ? caracteristicas : [],
      disponible: disponible !== undefined ? disponible : true
    });

    await nuevaMascota.save();

    return res.status(201).json({
      mensaje: 'Mascota registrada exitosamente.',
      mascota: nuevaMascota
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        mensaje: mensajes.join('. ') || 'Error de validación en los datos de la mascota.'
      });
    }
    console.error('Error al crear mascota:', error);
    return res.status(500).json({
      mensaje: 'Error al registrar la mascota.',
      error: error.message
    });
  }
};

/**
 * PUT /api/mascotas/:id (Solo Admin)
 * Actualiza los datos de una mascota existente.
 */
const actualizarMascota = async (req, res) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    const mascota = await Mascota.findOne({ _id: id, eliminada: { $ne: true } });
    if (!mascota) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    const camposPermitidos = [
      'nombre',
      'tipo',
      'tipoOtro',
      'raza',
      'edadCategoria',
      'edadTexto',
      'tamano',
      'sexo',
      'ciudad',
      'descripcion',
      'color',
      'foto',
      'fotos',
      'caracteristicas',
      'disponible'
    ];

    camposPermitidos.forEach((campo) => {
      if (req.body[campo] !== undefined) {
        if (campo === 'fotos') {
          mascota.fotos = normalizarFotos(req.body.fotos);
        } else {
          mascota[campo] = req.body[campo];
        }
      }
    });

    await mascota.save();

    return res.json({
      mensaje: 'Mascota actualizada exitosamente.',
      mascota
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        mensaje: mensajes.join('. ') || 'Error de validación en los datos de la mascota.'
      });
    }
    console.error('Error al actualizar mascota:', error);
    return res.status(500).json({
      mensaje: 'Error al actualizar la mascota.',
      error: error.message
    });
  }
};

/**
 * DELETE /api/mascotas/:id (Solo Admin)
 * Elimina una mascota. Si tiene solicitudes asociadas, conserva el historial marcándola como eliminada.
 */
const eliminarMascota = async (req, res) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    const mascota = await Mascota.findOne({ _id: id, eliminada: { $ne: true } });
    if (!mascota) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada.' });
    }

    // Regla de negocio: si la mascota tiene solicitudes, no borrar físicamente para conservar el historial
    const totalSolicitudes = await Solicitud.countDocuments({ mascota: id });

    if (totalSolicitudes > 0) {
      mascota.eliminada = true;
      mascota.disponible = false;
      await mascota.save();

      return res.json({
        mensaje: 'Mascota retirada del catálogo y conservada en el historial de solicitudes.',
        id: mascota.id
      });
    }

    // Si no tiene solicitudes asociadas, eliminación física
    await Mascota.findByIdAndDelete(id);

    return res.json({
      mensaje: 'Mascota eliminada exitosamente.',
      id
    });
  } catch (error) {
    console.error('Error al eliminar mascota:', error);
    return res.status(500).json({
      mensaje: 'Error al eliminar la mascota.',
      error: error.message
    });
  }
};

module.exports = {
  listarMascotas,
  obtenerMascota,
  crearMascota,
  actualizarMascota,
  eliminarMascota
};

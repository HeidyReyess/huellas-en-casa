/**
 * CONTROLADOR: solicitudes
 * Contiene la lógica (qué hace cada petición). Las rutas solo lo llaman.
 */
const mongoose = require('mongoose');
const Solicitud = require('../models/Solicitud');
const Mascota = require('../models/Mascota');
const { analizarSolicitud } = require('../servicios/analisisIA');

/**
 * Validador auxiliar para ObjectIds de MongoDB
 */
const esIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * Lista de chequeo: cuenta cuántos de los 12 requisitos cumple.
 * Ya NO rechaza sola: el porcentaje es un dato de apoyo para el admin,
 * junto con el análisis de la IA.
 */
const evaluarRequisitos = (c) => {
  const requisitos = [
    Number(c.edad) >= 18,
    ['Propia', 'Familiar'].includes(c.tenencia) || (c.tenencia === 'Arrendada' && c.permisoArrendador === true),
    c.todosDeAcuerdo === true,
    c.espacioAdecuado === true,
    Number(c.horasDisponibles) >= 2,
    c.horasSola !== undefined && c.horasSola !== null && c.horasSola !== '' && Number(c.horasSola) <= 8,
    c.puedePagarVeterinario === true,
    c.compromisoVacunar === true,
    c.compromisoEsterilizar === true,
    c.compromisoNoAbandonar === true,
    c.compromisoSeguimiento === true,
    c.compromisoAvisar === true
  ];

  const total = requisitos.length;
  const cumplidos = requisitos.filter(Boolean).length;
  return { total, cumplidos, porcentaje: Math.round((cumplidos / total) * 100) };
};

/**
 * POST /api/solicitudes (Solo Adoptante)
 * Registra una nueva solicitud de adopción y la analiza con IA.
 */
const crearSolicitud = async (req, res) => {
  try {
    const mascotaId = req.body.mascotaId || req.body.mascota;

    if (!mascotaId || !esIdValido(mascotaId)) {
      return res.status(400).json({
        mensaje: 'Debe proporcionar un ID de mascota válido.'
      });
    }

    const mascota = await Mascota.findOne({ _id: mascotaId, eliminada: { $ne: true } });
    if (!mascota) {
      return res.status(404).json({
        mensaje: 'La mascota seleccionada no fue encontrada.'
      });
    }

    // Regla de negocio: No permitir solicitudes a mascotas no disponibles
    if (!mascota.disponible) {
      return res.status(400).json({
        mensaje: 'La mascota no está disponible para adopción.'
      });
    }

    // Regla de negocio: No puede tener dos solicitudes activas para la misma mascota
    const solicitudActiva = await Solicitud.findOne({
      usuario: req.usuario._id,
      mascota: mascotaId,
      estado: { $in: ['pendiente', 'entrevista'] }
    });

    if (solicitudActiva) {
      return res.status(409).json({
        mensaje: 'Ya tienes una solicitud en proceso para esta mascota.'
      });
    }

    // Regla de negocio: campos principales obligatorios
    if (!String(req.body.motivo || '').trim() || !String(req.body.telefono || '').trim() || !String(req.body.direccion || '').trim()) {
      return res.status(400).json({
        mensaje: 'El motivo, el teléfono y la dirección son obligatorios.'
      });
    }

    const chequeo = req.body.chequeo || {};
    const resultado = evaluarRequisitos(chequeo);

    // Toda solicitud queda "pendiente": la decisión es del administrador
    const nuevaSolicitud = new Solicitud({
      usuario: req.usuario._id,
      mascota: mascotaId,
      estado: 'pendiente',
      motivo: req.body.motivo || req.body.mensaje || '',
      telefono: req.body.telefono || '',
      direccion: req.body.direccion || '',
      tipoVivienda: req.body.tipoVivienda || '',
      tieneMascotas: req.body.tieneMascotas !== undefined ? req.body.tieneMascotas : false,
      comentarios: req.body.comentarios || '',
      fotoEspacio: req.body.fotoEspacio || '',
      chequeo,
      requisitosCumplidos: resultado.cumplidos,
      requisitosTotal: resultado.total,
      porcentaje: resultado.porcentaje
    });

    await nuevaSolicitud.save();

    // Análisis con IA (si falla, la solicitud igual queda guardada)
    nuevaSolicitud.analisisIA = await analizarSolicitud(nuevaSolicitud, mascota);
    await nuevaSolicitud.save();

    return res.status(201).json({
      mensaje: 'Solicitud de adopción enviada con éxito.',
      solicitud: { id: nuevaSolicitud.id, estado: nuevaSolicitud.estado }
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        mensaje: mensajes.join('. ') || 'Error de validación en los datos de la solicitud.'
      });
    }
    console.error('Error al crear solicitud:', error);
    return res.status(500).json({
      mensaje: 'Error al procesar la solicitud de adopción.',
      error: error.message
    });
  }
};

/**
 * GET /api/solicitudes (Solo Admin)
 * Obtiene todas las solicitudes con los datos asociados de usuario y mascota.
 */
const listarSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Solicitud.find()
      .populate('usuario', 'nombre email rol')
      .populate('mascota')
      .sort({ createdAt: -1 });

    // Regla de negocio: Conservar historial sin fallar si la mascota fue eliminada
    const resultado = solicitudes.map((sol) => {
      const obj = sol.toJSON();
      if (!obj.mascota) {
        obj.mascota = {
          id: null,
          nombre: 'Mascota no disponible (eliminada)',
          disponible: false
        };
      }
      return obj;
    });

    return res.json(resultado);
  } catch (error) {
    console.error('Error al obtener solicitudes:', error);
    return res.status(500).json({
      mensaje: 'Error al consultar las solicitudes de adopción.',
      error: error.message
    });
  }
};

/**
 * PUT /api/solicitudes/:id (Solo Admin)
 * Cambia el estado: pendiente → entrevista → aprobada / rechazada.
 */
const responderSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    const motivoRechazo = String(req.body.motivoRechazo || '').trim();

    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Solicitud no encontrada.' });
    }

    if (!['entrevista', 'aprobada', 'rechazada'].includes(estado)) {
      return res.status(400).json({
        mensaje: 'Estado inválido. Solo se permite "entrevista", "aprobada" o "rechazada".'
      });
    }

    const solicitud = await Solicitud.findById(id);
    if (!solicitud) {
      return res.status(404).json({ mensaje: 'Solicitud no encontrada.' });
    }

    // Regla de negocio: solo se modifican solicitudes en proceso
    if (!['pendiente', 'entrevista'].includes(solicitud.estado)) {
      return res.status(400).json({
        mensaje: `No se puede modificar una solicitud que ya se encuentra en estado "${solicitud.estado}".`
      });
    }

    // Regla de negocio: para pasar a entrevista hay que agendar la cita
    // (si ya está en entrevista, se puede cambiar la cita)
    let cita = null;
    if (estado === 'entrevista') {
      const datos = req.body.cita || {};
      const fecha = new Date(datos.fecha);
      cita = {
        tipo: datos.tipo,
        fecha,
        lugar: String(datos.lugar || '').trim(),
        nota: String(datos.nota || '').trim()
      };
      if (!['entrevista', 'visita'].includes(cita.tipo)) {
        return res.status(400).json({ mensaje: 'Elige si es una entrevista o una visita al hogar.' });
      }
      if (!datos.fecha || isNaN(fecha.getTime())) {
        return res.status(400).json({ mensaje: 'Escribe la fecha y la hora de la cita.' });
      }
      if (fecha <= new Date()) {
        return res.status(400).json({ mensaje: 'La fecha de la cita debe ser futura.' });
      }
      if (!cita.lugar) {
        return res.status(400).json({ mensaje: 'Escribe el lugar o la modalidad de la cita.' });
      }
    }

    // Regla de negocio: para rechazar, el admin debe escribir el motivo
    if (estado === 'rechazada' && !motivoRechazo) {
      return res.status(400).json({ mensaje: 'Debes escribir el motivo del rechazo.' });
    }

    const cambioDeCita = estado === 'entrevista' && solicitud.estado === 'entrevista';
    solicitud.estado = estado;
    if (estado === 'rechazada') solicitud.motivoRechazo = motivoRechazo;
    if (cita) solicitud.cita = cita;
    await solicitud.save();

    let mensaje = 'Solicitud actualizada.';
    if (estado === 'entrevista') {
      mensaje = cambioDeCita
        ? 'Cita actualizada. El adoptante verá la nueva fecha en "Mis solicitudes".'
        : 'Cita agendada. El adoptante la verá en "Mis solicitudes".';
    }
    if (estado === 'rechazada') mensaje = 'Solicitud rechazada.';

    if (estado === 'aprobada') {
      // Regla de negocio: Al aprobar, la mascota queda no disponible
      // y las demás solicitudes en proceso de esa mascota quedan rechazadas
      await Mascota.findByIdAndUpdate(solicitud.mascota, { disponible: false });

      await Solicitud.updateMany(
        {
          mascota: solicitud.mascota,
          _id: { $ne: solicitud._id },
          estado: { $in: ['pendiente', 'entrevista'] }
        },
        { estado: 'rechazada', motivoRechazo: 'La mascota fue adoptada por otra familia.' }
      );

      mensaje = 'Solicitud aprobada exitosamente. La mascota se marcó como no disponible y las demás solicitudes en proceso fueron rechazadas.';
    }

    const solicitudActualizada = await Solicitud.findById(id)
      .populate('usuario', 'nombre email')
      .populate('mascota');

    return res.json({ mensaje, solicitud: solicitudActualizada });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        mensaje: mensajes.join('. ') || 'Error de validación en los datos de la solicitud.'
      });
    }
    console.error('Error al actualizar solicitud:', error);
    return res.status(500).json({
      mensaje: 'Error al actualizar la solicitud de adopción.',
      error: error.message
    });
  }
};

/**
 * POST /api/solicitudes/:id/analizar (Solo Admin)
 * Vuelve a pedir el análisis de IA (por si la primera vez falló).
 */
const reanalizarSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    if (!esIdValido(id)) {
      return res.status(404).json({ mensaje: 'Solicitud no encontrada.' });
    }

    const solicitud = await Solicitud.findById(id);
    if (!solicitud) {
      return res.status(404).json({ mensaje: 'Solicitud no encontrada.' });
    }

    const mascota = await Mascota.findById(solicitud.mascota);
    if (!mascota) {
      return res.status(400).json({ mensaje: 'La mascota de esta solicitud ya no existe.' });
    }

    solicitud.analisisIA = await analizarSolicitud(solicitud, mascota);
    await solicitud.save();

    return res.json({
      mensaje: solicitud.analisisIA.estado === 'listo' ? 'Análisis actualizado.' : 'La IA no está disponible en este momento.',
      analisisIA: solicitud.analisisIA
    });
  } catch (error) {
    console.error('Error al reanalizar solicitud:', error);
    return res.status(500).json({
      mensaje: 'Error al analizar la solicitud.',
      error: error.message
    });
  }
};

/**
 * GET /api/solicitudes/mias (Solo Adoptante)
 * Devuelve las solicitudes del usuario que inició sesión, para que vea su estado.
 * No incluye el análisis de la IA ni el porcentaje (son solo para el admin).
 */
const misSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Solicitud.find({ usuario: req.usuario._id })
      .select('-analisisIA -porcentaje -requisitosCumplidos -requisitosTotal')
      .populate('mascota')
      .sort({ createdAt: -1 });

    const resultado = solicitudes.map((sol) => {
      const obj = sol.toJSON();
      if (!obj.mascota) {
        obj.mascota = { id: null, nombre: 'Mascota no disponible (eliminada)', disponible: false };
      }
      return obj;
    });

    return res.json(resultado);
  } catch (error) {
    console.error('Error al obtener mis solicitudes:', error);
    return res.status(500).json({
      mensaje: 'Error al consultar tus solicitudes.',
      error: error.message
    });
  }
};

module.exports = {
  crearSolicitud,
  listarSolicitudes,
  responderSolicitud,
  reanalizarSolicitud,
  misSolicitudes
};

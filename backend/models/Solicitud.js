const mongoose = require('mongoose');

const solicitudSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: [true, 'El usuario solicitante es obligatorio']
    },
    mascota: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mascota',
      required: [true, 'La mascota solicitada es obligatoria']
    },
    estado: {
      type: String,
      enum: ['pendiente', 'entrevista', 'aprobada', 'rechazada'],
      default: 'pendiente'
    },
    motivo: {
      type: String,
      trim: true,
      default: ''
    },
    telefono: {
      type: String,
      trim: true,
      default: ''
    },
    direccion: {
      type: String,
      trim: true,
      default: ''
    },
    tipoVivienda: {
      type: String,
      trim: true,
      default: ''
    },
    tieneMascotas: {
      type: Boolean,
      default: false
    },
    comentarios: {
      type: String,
      trim: true,
      default: ''
    },
    // Lista de chequeo: datos para saber si la persona puede adoptar
    chequeo: {
      edad: { type: Number, min: [0, 'La edad no puede ser negativa'] },
      ocupacion: { type: String, trim: true, default: '' },
      tenencia: { type: String, enum: ['Propia', 'Arrendada', 'Familiar', ''], default: '' },
      permisoArrendador: { type: Boolean, default: false },
      tienePatio: { type: Boolean, default: false },
      espacioAdecuado: { type: Boolean, default: false },
      personasEnCasa: { type: Number, min: [1, 'Debe vivir al menos una persona'] },
      hayNinos: { type: Boolean, default: false },
      todosDeAcuerdo: { type: Boolean, default: false },
      horasDisponibles: { type: Number, min: [0, 'Las horas no pueden ser negativas'], max: [24, 'Máximo 24 horas'] },
      horasSola: { type: Number, min: [0, 'Las horas no pueden ser negativas'], max: [24, 'Máximo 24 horas'] },
      cuidadorViajes: { type: String, trim: true, default: '' },
      presupuesto: { type: String, trim: true, default: '' },
      puedePagarVeterinario: { type: Boolean, default: false },
      cualesMascotas: { type: String, trim: true, default: '' },
      mascotasVacunadas: { type: Boolean, default: false },
      experienciaPrevia: { type: String, trim: true, default: '' },
      compromisoVacunar: { type: Boolean, default: false },
      compromisoEsterilizar: { type: Boolean, default: false },
      compromisoNoAbandonar: { type: Boolean, default: false },
      compromisoSeguimiento: { type: Boolean, default: false },
      compromisoAvisar: { type: Boolean, default: false }
    },
    // Cuántos requisitos cumplió (ej. 12 de 12)
    requisitosCumplidos: { type: Number, default: 0 },
    requisitosTotal: { type: Number, default: 0 },
    // Porcentaje de la lista de chequeo (dato de apoyo para el admin)
    porcentaje: { type: Number, default: 0 },
    // Foto del espacio donde vivirá la mascota
    fotoEspacio: { type: String, trim: true, default: '' },
    // Motivo que escribe el admin cuando rechaza
    motivoRechazo: { type: String, trim: true, default: '' },
    // Cita que agenda el admin al pasar la solicitud a entrevista
    cita: {
      tipo: { type: String, enum: ['entrevista', 'visita', ''], default: '' },
      fecha: { type: Date },
      lugar: { type: String, trim: true, default: '', maxlength: [200, 'El lugar es muy largo'] },
      nota: { type: String, trim: true, default: '', maxlength: [500, 'La nota es muy larga'] }
    },
    // Análisis hecho por la IA (DeepSeek) para ayudar al admin
    analisisIA: {
      estado: { type: String, enum: ['listo', 'no disponible', ''], default: '' },
      error: { type: String, default: '' },
      puntaje: { type: Number, min: 0, max: 100 },
      riesgo: { type: String, enum: ['bajo', 'medio', 'alto', ''], default: '' },
      resumen: { type: String, default: '' },
      contradicciones: [{ type: String }],
      compatibilidad: { type: String, default: '' },
      preguntasEntrevista: [{ type: String }],
      recomendacion: { type: String, enum: ['aprobar', 'entrevista', 'rechazar', ''], default: '' },
      fecha: { type: Date }
    }
  },
  {
    timestamps: true
  }
);

// Transformación toJSON: id en vez de _id y sin __v
solicitudSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Solicitud', solicitudSchema);

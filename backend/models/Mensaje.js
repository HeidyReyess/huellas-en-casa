const mongoose = require('mongoose');

/**
 * MODELO: Mensaje
 * Mensajes enviados desde el formulario de la página Contacto.
 */
const mensajeSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true
    },
    correo: {
      type: String,
      required: [true, 'El correo es obligatorio'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'El correo no es válido']
    },
    telefono: {
      type: String,
      trim: true,
      default: ''
    },
    asunto: {
      type: String,
      enum: ['adopcion', 'info', 'voluntariado', 'donacion', 'otro', ''],
      default: ''
    },
    mensaje: {
      type: String,
      required: [true, 'El mensaje es obligatorio'],
      trim: true
    },
    leido: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// id en vez de _id y sin __v
mensajeSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Mensaje', mensajeSchema);

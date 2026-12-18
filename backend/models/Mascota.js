const mongoose = require('mongoose');

const mascotaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la mascota es obligatorio'],
      trim: true
    },
    tipo: {
      type: String,
      required: [true, 'El tipo de mascota es obligatorio'],
      enum: ['Perro', 'Gato', 'Conejo', 'Otro'],
      default: 'Perro'
    },
    // Si el tipo es "Otro", aquí se escribe qué animal es (ej. Hámster)
    tipoOtro: {
      type: String,
      default: '',
      trim: true
    },
    raza: {
      type: String,
      required: [true, 'La raza es obligatoria'],
      trim: true
    },
    edadCategoria: {
      type: String,
      enum: ['Cachorro', 'Joven', 'Adulto', 'Senior'],
      default: 'Adulto'
    },
    edadTexto: {
      type: String,
      required: [true, 'La edad en texto es obligatoria'],
      trim: true
    },
    tamano: {
      type: String,
      enum: ['Pequeño', 'Mediano', 'Grande'],
      default: 'Mediano'
    },
    sexo: {
      type: String,
      enum: ['Macho', 'Hembra'],
      required: [true, 'El sexo de la mascota es obligatorio']
    },
    ciudad: {
      type: String,
      default: 'Neiva',
      trim: true
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true
    },
    color: {
      type: String,
      default: '#E2A33D'
    },
    foto: {
      type: String,
      default: ''
    },
    fotos: {
      type: [String],
      default: []
    },
    caracteristicas: {
      type: [String],
      default: []
    },
    disponible: {
      type: Boolean,
      default: true
    },
    eliminada: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Transformación toJSON: id en vez de _id y sin __v
mascotaSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Mascota', mascotaSchema);

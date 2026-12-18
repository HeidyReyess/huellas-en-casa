/**
 * CONTROLADOR: auth
 * Contiene la lógica (qué hace cada petición). Las rutas solo lo llaman.
 */
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

/**
 * Genera un token JWT con expiración de 1 día
 */
const generarToken = (usuario) => {
  return jwt.sign(
    {
      id: usuario._id,
      email: usuario.email,
      rol: usuario.rol
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

/**
 * POST /api/auth/registro (Público)
 * Registra un nuevo usuario siempre con rol "adoptante".
 */
const registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    // Validar campos obligatorios
    if (!nombre || !email || !password) {
      return res.status(400).json({
        mensaje: 'Todos los campos son obligatorios: nombre, email y password.'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        mensaje: 'La contraseña debe tener al menos 6 caracteres.'
      });
    }

    const emailNormalizado = email.toLowerCase().trim();

    // Verificar si el correo ya existe
    const usuarioExistente = await Usuario.findOne({ email: emailNormalizado });
    if (usuarioExistente) {
      return res.status(409).json({
        mensaje: 'El correo electrónico ya se encuentra registrado.'
      });
    }

    // El registro SIEMPRE crea rol "adoptante", ignorando cualquier "rol" del body
    const nuevoUsuario = new Usuario({
      nombre: nombre.trim(),
      email: emailNormalizado,
      password,
      rol: 'adoptante'
    });

    await nuevoUsuario.save();

    const token = generarToken(nuevoUsuario);

    return res.status(201).json({
      mensaje: 'Usuario registrado exitosamente.',
      usuario: nuevoUsuario,
      token
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        mensaje: mensajes.join('. ') || 'Error de validación en los datos del usuario.'
      });
    }
    console.error('Error en registro:', error);
    return res.status(500).json({
      mensaje: 'Ocurrió un error al registrar el usuario.',
      error: error.message
    });
  }
};

/**
 * POST /api/auth/login (Público)
 * Inicia sesión validando credenciales.
 */
const iniciarSesion = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        mensaje: 'El correo y la contraseña son obligatorios.'
      });
    }

    const emailNormalizado = email.toLowerCase().trim();
    const usuario = await Usuario.findOne({ email: emailNormalizado });

    // Mensaje de login genérico por seguridad
    if (!usuario) {
      return res.status(401).json({
        mensaje: 'Correo o contraseña incorrectos'
      });
    }

    const passwordValido = await usuario.compararPassword(password);
    if (!passwordValido) {
      return res.status(401).json({
        mensaje: 'Correo o contraseña incorrectos'
      });
    }

    const token = generarToken(usuario);

    return res.json({
      mensaje: 'Inicio de sesión exitoso.',
      usuario,
      token
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({
      mensaje: 'Ocurrió un error al iniciar sesión.',
      error: error.message
    });
  }
};

/**
 * GET /api/auth/perfil (Privado)
 * Obtiene el perfil del usuario autenticado
 */
const obtenerPerfil = async (req, res) => {
  res.json({
    usuario: req.usuario
  });
};

module.exports = {
  registrar,
  iniciarSesion,
  obtenerPerfil
};

const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

/**
 * Middleware para validar token JWT en header Authorization
 */
const verificarToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'Acceso no autorizado. Token no proporcionado o inválido.' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ mensaje: 'Acceso no autorizado. Token vacío.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Obtener siempre el usuario y rol desde la base de datos para máxima consistencia y seguridad
    const usuario = await Usuario.findById(decoded.id).select('-password');
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Token no válido. El usuario no existe.' });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token inválido o expirado.' });
  }
};

/**
 * Middleware para autorizar según uno o más roles
 */
const soloRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ mensaje: 'Usuario no autenticado.' });
    }

    // Tomar rol directamente del usuario autenticado (BD/Token), nunca de req.body
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: 'Acceso denegado: no tienes permisos para realizar esta acción.' });
    }

    next();
  };
};

module.exports = {
  verificarToken,
  soloRol
};

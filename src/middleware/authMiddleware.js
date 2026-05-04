const jwt = require('jsonwebtoken');
require('dotenv').config();

const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  // El token viene así:
  // Authorization: Bearer token_aqui
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      mensaje: 'Acceso denegado. No se proporcionó token'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos el id del usuario autenticado
    req.usuarioId = decoded.id;

    next();
  } catch (error) {
    return res.status(403).json({
      mensaje: 'Token inválido o expirado'
    });
  }
};

module.exports = verificarToken;
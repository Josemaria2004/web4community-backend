const express = require('express');
const router = express.Router();

const {
  registrarUsuario,
  loginUsuario
} = require('../controllers/usuarioController');

// Ruta para registrar usuario
router.post('/registrar', registrarUsuario);

// Ruta para iniciar sesión
router.post('/login', loginUsuario);

module.exports = router;
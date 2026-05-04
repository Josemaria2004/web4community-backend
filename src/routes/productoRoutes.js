const express = require('express');
const router = express.Router();

const verificarToken = require('../middleware/authMiddleware');

const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productoController');

// Todas estas rutas están protegidas con JWT
router.get('/', verificarToken, obtenerProductos);
router.get('/:id', verificarToken, obtenerProductoPorId);
router.post('/', verificarToken, crearProducto);
router.put('/:id', verificarToken, actualizarProducto);
router.delete('/:id', verificarToken, eliminarProducto);

module.exports = router;
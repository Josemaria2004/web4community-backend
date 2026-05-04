const db = require('../config/db');

// Obtener todos los productos del usuario autenticado
const obtenerProductos = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;

    const [productos] = await db.promise().query(
      'SELECT * FROM productos WHERE usuario_id = ? ORDER BY created_at DESC',
      [usuarioId]
    );

    res.json({
      mensaje: 'Productos obtenidos correctamente',
      productos
    });

  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

// Obtener un producto por ID
const obtenerProductoPorId = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;
    const { id } = req.params;

    const [productos] = await db.promise().query(
      'SELECT * FROM productos WHERE id = ? AND usuario_id = ?',
      [id, usuarioId]
    );

    if (productos.length === 0) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json({
      mensaje: 'Producto obtenido correctamente',
      producto: productos[0]
    });

  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

// Crear producto
const crearProducto = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;
    const { nombre, descripcion, precio, stock } = req.body;

    if (!nombre || precio === undefined || stock === undefined) {
      return res.status(400).json({
        mensaje: 'Nombre, precio y stock son obligatorios'
      });
    }

    if (Number(precio) < 0 || Number(stock) < 0) {
      return res.status(400).json({
        mensaje: 'El precio y el stock no pueden ser negativos'
      });
    }

    const [resultado] = await db.promise().query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, usuario_id) VALUES (?, ?, ?, ?, ?)',
      [nombre, descripcion || '', precio, stock, usuarioId]
    );

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      producto: {
        id: resultado.insertId,
        nombre,
        descripcion: descripcion || '',
        precio,
        stock,
        usuario_id: usuarioId
      }
    });

  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

// Actualizar producto
const actualizarProducto = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;

    if (!nombre || precio === undefined || stock === undefined) {
      return res.status(400).json({
        mensaje: 'Nombre, precio y stock son obligatorios'
      });
    }

    const [resultado] = await db.promise().query(
      `UPDATE productos 
       SET nombre = ?, descripcion = ?, precio = ?, stock = ?
       WHERE id = ? AND usuario_id = ?`,
      [nombre, descripcion || '', precio, stock, id, usuarioId]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado o no tienes permiso para editarlo'
      });
    }

    res.json({
      mensaje: 'Producto actualizado exitosamente',
      producto: {
        id,
        nombre,
        descripcion: descripcion || '',
        precio,
        stock
      }
    });

  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

// Eliminar producto
const eliminarProducto = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;
    const { id } = req.params;

    const [resultado] = await db.promise().query(
      'DELETE FROM productos WHERE id = ? AND usuario_id = ?',
      [id, usuarioId]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado o no tienes permiso para eliminarlo'
      });
    }

    res.json({
      mensaje: 'Producto eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      mensaje: 'Error en el servidor'
    });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
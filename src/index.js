const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar conexión a MySQL
const db = require('./config/db');

// Importar rutas
const usuarioRoutes = require('./routes/usuarioRoutes');
const productoRoutes = require('./routes/productoRoutes');

// Crear app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    mensaje: 'Servidor funcionando correctamente',
    timestamp: new Date()
  });
});

// Rutas de la API
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/productos', productoRoutes);

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'Ruta no encontrada'
  });
});

// Puerto
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
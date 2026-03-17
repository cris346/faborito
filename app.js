// app.js
const express = require('express');
const cors = require('cors');
const favoritosRoutes = require('./routes/favoritos');

const app = express();
const PORT = 3000;

// Middlewares globales
app.use(cors()); // Permitir peticiones desde cualquier origen (útil para pruebas)
app.use(express.json()); // Parsear JSON en el body
app.use(express.urlencoded({ extended: true })); // Parsear datos de formularios

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        message: '🚀 API de Favoritos de Empleos',
        version: '1.0.0',
        endpoints: {
            'POST /api/favoritos': 'Guardar un empleo favorito',
            'GET /api/favoritos/:id_usuario': 'Ver favoritos de un usuario',
            'DELETE /api/favoritos/:id': 'Eliminar un favorito'
        }
    });
});

// Montar las rutas de favoritos
app.use('/api/favoritos', favoritosRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log('='.repeat(50));
    console.log('🚀 Servidor corriendo en:');
    console.log(`   http://localhost:${PORT}`);
    console.log(`   http://0.0.0.0:${PORT} (accesible en red local)`);
    console.log('='.repeat(50));
});

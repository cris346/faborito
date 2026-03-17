// middlewares/authMiddleware.js

/**
 * Middleware simulado de autenticación
 * En el proyecto real, este middleware validará el token JWT del Módulo 1
 * Por ahora, simula que el usuario ya está autenticado
 */
const authMiddleware = (req, res, next) => {
    console.log('🔐 Middleware de autenticación ejecutado (Simulación)');
    
    // Simulamos que el Módulo 1 ya validó el token y extrajo el id_usuario
    // En producción, esto vendría del token JWT decodificado
    req.usuario = { 
        id_usuario: 1,  // Usuario de prueba
        nombre: 'Usuario Test'
    };
    
    // Continuar con la petición
    next();
};

module.exports = authMiddleware;

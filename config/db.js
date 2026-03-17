// config/db.js
const mysql = require('mysql2');

// Configuración de la conexión a MySQL
// IMPORTANTE: Cambiar estos valores según tu configuración en Linux
const pool = mysql.createPool({
    host: 'localhost',      // Cambia a la IP de tu máquina Linux si usas red local
    user: 'root',           // Tu usuario de MySQL
    password: '',           // Tu contraseña de MySQL
    database: 'test_empleos',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Probar la conexión
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error conectando a MySQL:', err.message);
        return;
    }
    console.log('✅ Conexión exitosa a MySQL');
    connection.release();
});

// Exportar el pool con promesas para usar async/await
module.exports = pool.promise();

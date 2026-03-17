-- database.sql
-- Script para crear la base de datos y la tabla de favoritos

-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS test_empleos;
USE test_empleos;

-- Crear tabla de favoritos
CREATE TABLE IF NOT EXISTS favoritos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    id_empleo VARCHAR(100) NOT NULL,
    titulo_empleo VARCHAR(255) NOT NULL,
    empresa VARCHAR(255),
    fecha_guardado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_favorito (id_usuario, id_empleo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Índices para mejorar el rendimiento
CREATE INDEX idx_usuario ON favoritos(id_usuario);
CREATE INDEX idx_empleo ON favoritos(id_empleo);

-- Insertar algunos datos de prueba (opcional)
INSERT INTO favoritos (id_usuario, id_empleo, titulo_empleo, empresa) VALUES
(1, 'EMP001', 'Desarrollador Full Stack', 'TechCorp'),
(1, 'EMP002', 'Diseñador UI/UX', 'DesignStudio'),
(2, 'EMP001', 'Desarrollador Full Stack', 'TechCorp');

-- Verificar la creación
SELECT * FROM favoritos;

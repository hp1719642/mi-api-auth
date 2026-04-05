// routes/authRoutes.js - Define las URLs disponibles para autenticación
// UBICACIÓN: Crear carpeta "routes" en raíz

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// RUTA DE REGISTRO
// URL: POST http://localhost:3000/api/auth/register
// Esta ruta recibe { "username": "ejemplo", "password": "123456" }
router.post('/register', authController.register);

// RUTA DE LOGIN
// URL: POST http://localhost:3000/api/auth/login
// Esta ruta recibe { "username": "ejemplo", "password": "123456" }
router.post('/login', authController.login);

// Exportar el router para usarlo en server.js
module.exports = router;
// server.js - Archivo principal que inicia el servidor
// IMPORTANTE: Este archivo va en la RAIZ del proyecto

// Cargar variables de entorno desde archivo .env
require('dotenv').config();

// Importar módulos necesarios
const express = require('express');
const mongoose = require('mongoose');

// Crear la aplicación de Express
const app = express();

// MIDDLEWARE: Funciones que se ejecutan antes de llegar a las rutas
// express.json() permite que el servidor entienda datos en formato JSON
app.use(express.json());

// Importar las rutas de autenticación
const authRoutes = require('./routes/authRoutes');

// Usar las rutas - todas las rutas de auth comenzarán con /api/auth
app.use('/api/auth', authRoutes);

// Ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
    res.json({ mensaje: 'API funcionando correctamente' });
});

// CONEXIÓN A MONGODB
const connectDB = async () => {
    try {
        // Conectar a MongoDB usando la URL del archivo .env
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB conectado exitosamente');
    } catch (error) {
        console.error('❌ Error conectando a MongoDB:', error.message);
        // Si falla la conexión, cerrar el proceso
        process.exit(1);
    }
};

// Llamar a la función de conexión
connectDB();

// INICIAR EL SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
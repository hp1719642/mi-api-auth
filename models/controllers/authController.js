// controllers/authController.js - Lógica de negocio para autenticación
// UBICACIÓN: Crear carpeta "controllers" en raíz

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// CONTROLADOR DE REGISTRO
// Función que maneja la creación de nuevos usuarios
const register = async (req, res) => {
    try {
        // 1. Obtener datos del cuerpo de la petición (body)
        const { username, password } = req.body;
        
        // 2. Validar que los datos no estén vacíos
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Usuario y contraseña son obligatorios'
            });
        }
        
        // 3. Verificar si el usuario ya existe
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({
                success: false,
                error: 'El nombre de usuario ya está en uso'
            });
        }
        
        // 4. Crear el nuevo usuario (la contraseña se encripta automáticamente)
        const user = new User({ username, password });
        await user.save();  // Guardar en MongoDB
        
        // 5. Crear token JWT para el nuevo usuario
        const token = jwt.sign(
            { userId: user._id, username: user.username },  // Datos que guardamos en el token
            process.env.JWT_SECRET,  // Secreto para firmar el token
            { expiresIn: '24h' }     // El token expira en 24 horas
        );
        
        // 6. Enviar respuesta exitosa
        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            token: token,
            user: {
                id: user._id,
                username: user.username
            }
        });
        
    } catch (error) {
        // Manejar cualquier error
        console.error('Error en registro:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor'
        });
    }
};

// CONTROLADOR DE LOGIN
// Función que maneja la autenticación de usuarios existentes
const login = async (req, res) => {
    try {
        // 1. Obtener credenciales del cuerpo de la petición
        const { username, password } = req.body;
        
        // 2. Validar que los datos no estén vacíos
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Usuario y contraseña son obligatorios'
            });
        }
        
        // 3. Buscar el usuario en la base de datos
        const user = await User.findOne({ username });
        
        // 4. Si el usuario no existe, error de autenticación
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Error en la autenticación: Usuario o contraseña incorrectos'
            });
        }
        
        // 5. Verificar la contraseña usando el método que creamos en el modelo
        const isValidPassword = await user.comparePassword(password);
        
        // 6. Si la contraseña es incorrecta, error de autenticación
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                error: 'Error en la autenticación: Usuario o contraseña incorrectos'
            });
        }
        
        // 7. Si todo es correcto, crear un nuevo token
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        // 8. Enviar respuesta de autenticación satisfactoria
        res.status(200).json({
            success: true,
            message: '✅ Autenticación satisfactoria',
            token: token,
            user: {
                id: user._id,
                username: user.username
            }
        });
        
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor'
        });
    }
};

// Exportar las funciones para usarlas en las rutas
module.exports = {
    register,
    login
};
// models/User.js - Define cómo se guardan los usuarios en MongoDB
// UBICACIÓN: Crear carpeta "models" en raíz, dentro poner este archivo

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Esquema: La estructura que tendrá cada usuario en la base de datos
const userSchema = new mongoose.Schema({
    // Campo username: obligatorio, único, texto
    username: {
        type: String,
        required: [true, 'El nombre de usuario es obligatorio'],
        unique: true,
        trim: true,  // Elimina espacios al inicio/final
        minlength: [3, 'El usuario debe tener al menos 3 caracteres']
    },
    // Campo password: obligatorio, mínimo 6 caracteres
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria'],
        minlength: [6, 'La contraseña debe tener al menos 6 caracteres']
    },
    // Fechas automáticas
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// MIDDLEWARE DE MONGOOSE: Se ejecuta ANTES de guardar un usuario
// "pre" significa antes de la operación "save"
userSchema.pre('save', async function(next) {
    // 'this' se refiere al usuario que se está guardando
    
    // Si la contraseña no fue modificada, continuar sin encriptar
    if (!this.isModified('password')) {
        return next();
    }
    
    try {
        // Encriptar la contraseña con bcrypt
        // 10 es el número de rondas de encriptación (mayor = más seguro pero más lento)
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// MÉTODO PERSONALIZADO: Comparar contraseña ingresada con la guardada
userSchema.methods.comparePassword = async function(candidatePassword) {
    // candidatePassword: la contraseña que el usuario ingresó
    // this.password: la contraseña encriptada guardada en la BD
    return await bcrypt.compare(candidatePassword, this.password);
};

// Crear el modelo User basado en el esquema
const User = mongoose.model('User', userSchema);

module.exports = User;
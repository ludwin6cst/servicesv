const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    password: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    phone: {type: String, required: true, unique: true},
    role: {type: String, enum: ['client', 'provider'], default: 'client'}, // Nuevo campo
    isProfileComplete: {type: Boolean, default: false}, // Para saber si completó el wizard
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
});

const User = mongoose.model('User', userSchema);

module.exports = User;
const express = require('express');
const router = express.Router();
const providerController = require('../controllers/ProviderController');

// Ruta para registrar un nuevo proveedor
router.post('/register', providerController.registerProvider);

// Ruta para obtener perfil de proveedor por userId
router.get('/profile/:userId', providerController.getProviderProfile);

// Ruta para actualizar estado de disponibilidad
router.put('/status/:userId', providerController.updateProviderStatus);

// Ruta para buscar proveedores (para clientes)
router.get('/search', providerController.searchProviders);

module.exports = router;
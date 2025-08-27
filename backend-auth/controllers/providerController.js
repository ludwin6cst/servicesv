const User = require('../models/User');
const Provider = require('../models/Provider');

// Registrar un nuevo proveedor
exports.registerProvider = async (req, res) => {
    try {
        const { userId, providerData } = req.body;

        // Verificar que el usuario existe
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ 
                message: 'Usuario no encontrado' 
            });
        }

        // Verificar que el usuario no sea ya un proveedor
        const existingProvider = await Provider.findOne({ userId });
        if (existingProvider) {
            return res.status(400).json({ 
                message: 'Este usuario ya está registrado como proveedor' 
            });
        }

        // Validar datos obligatorios
        const requiredFields = ['category', 'description', 'basePrice'];
        for (const field of requiredFields) {
            if (!providerData[field]) {
                return res.status(400).json({ 
                    message: `El campo ${field} es obligatorio` 
                });
            }
        }

        // Validar que tenga al menos un servicio
        if ((!providerData.services || providerData.services.length === 0) && 
            (!providerData.customServices || providerData.customServices.length === 0)) {
            return res.status(400).json({ 
                message: 'Debe especificar al menos un servicio' 
            });
        }

        // Validar cobertura
        if (!providerData.coverage || 
            !providerData.coverage.departments || 
            providerData.coverage.departments.length === 0) {
            return res.status(400).json({ 
                message: 'Debe especificar al menos un departamento de cobertura' 
            });
        }

        // Validar horarios (al menos un día disponible)
        const hasAvailableDay = Object.values(providerData.schedule).some(day => day.available);
        if (!hasAvailableDay) {
            return res.status(400).json({ 
                message: 'Debe estar disponible al menos un día de la semana' 
            });
        }

        // Crear el proveedor
        const newProvider = new Provider({
            userId: userId,
            category: providerData.category,
            description: providerData.description,
            services: providerData.services || [],
            customServices: providerData.customServices || [],
            basePrice: providerData.basePrice,
            coverage: {
                departments: providerData.coverage.departments,
                municipalities: providerData.coverage.municipalities || []
            },
            schedule: providerData.schedule,
            socialMedia: {
                instagram: providerData.socialMedia?.instagram || '',
                facebook: providerData.socialMedia?.facebook || '',
                tiktok: providerData.socialMedia?.tiktok || '',
                whatsapp: providerData.socialMedia?.whatsapp || user.phone
            },
            isActive: providerData.isActive !== undefined ? providerData.isActive : true,
            profileImage: providerData.profileImage || ''
        });

        await newProvider.save();

        // Actualizar el rol del usuario a 'provider'
        await User.findByIdAndUpdate(userId, { 
            role: 'provider',
            isProfileComplete: true,
            updatedAt: new Date()
        });

        // Obtener el proveedor completo con datos del usuario
        const completeProvider = await Provider.findById(newProvider._id).populate('userId', 'name email phone');

        res.status(201).json({
            message: 'Proveedor registrado exitosamente',
            provider: completeProvider
        });

    } catch (error) {
        console.error('Error al registrar proveedor:', error);
        
        // Manejar errores de validación de Mongoose
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'Error de validación',
                errors: validationErrors
            });
        }

        res.status(500).json({
            message: 'Error interno del servidor al registrar proveedor',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
        });
    }
};

// Obtener perfil de proveedor por userId
exports.getProviderProfile = async (req, res) => {
    try {
        const { userId } = req.params;

        const provider = await Provider.findOne({ userId }).populate('userId', 'name email phone createdAt');
        
        if (!provider) {
            return res.status(404).json({ 
                message: 'Perfil de proveedor no encontrado' 
            });
        }

        res.status(200).json({
            provider: provider
        });

    } catch (error) {
        console.error('Error al obtener perfil de proveedor:', error);
        res.status(500).json({
            message: 'Error al obtener perfil de proveedor',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
        });
    }
};

// Actualizar estado de disponibilidad del proveedor
exports.updateProviderStatus = async (req, res) => {
    try {
        const { userId } = req.params;
        const { isActive } = req.body;

        const provider = await Provider.findOneAndUpdate(
            { userId },
            { isActive, updatedAt: new Date() },
            { new: true }
        ).populate('userId', 'name email phone');

        if (!provider) {
            return res.status(404).json({ 
                message: 'Proveedor no encontrado' 
            });
        }

        res.status(200).json({
            message: `Estado actualizado a ${isActive ? 'disponible' : 'no disponible'}`,
            provider: provider
        });

    } catch (error) {
        console.error('Error al actualizar estado del proveedor:', error);
        res.status(500).json({
            message: 'Error al actualizar estado',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
        });
    }
};

// Buscar proveedores (para el dashboard de clientes)
exports.searchProviders = async (req, res) => {
    try {
        const { 
            category, 
            department, 
            municipality, 
            minPrice, 
            maxPrice, 
            isActive = true,
            limit = 20,
            page = 1 
        } = req.query;

        // Construir filtros
        const filters = { isActive };

        if (category) {
            filters.category = category;
        }

        if (department) {
            filters['coverage.departments'] = { $in: [department] };
        }

        if (municipality) {
            filters['coverage.municipalities'] = { $in: [municipality] };
        }

        if (minPrice || maxPrice) {
            filters.basePrice = {};
            if (minPrice) filters.basePrice.$gte = parseFloat(minPrice);
            if (maxPrice) filters.basePrice.$lte = parseFloat(maxPrice);
        }

        // Calcular offset para paginación
        const offset = (parseInt(page) - 1) * parseInt(limit);

        // Buscar proveedores
        const providers = await Provider.find(filters)
            .populate('userId', 'name email phone createdAt')
            .limit(parseInt(limit))
            .skip(offset)
            .sort({ createdAt: -1 });

        // Contar total para paginación
        const totalProviders = await Provider.countDocuments(filters);

        res.status(200).json({
            providers: providers,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(totalProviders / parseInt(limit)),
                totalProviders: totalProviders,
                hasNextPage: offset + providers.length < totalProviders,
                hasPrevPage: parseInt(page) > 1
            }
        });

    } catch (error) {
        console.error('Error al buscar proveedores:', error);
        res.status(500).json({
            message: 'Error al buscar proveedores',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
        });
    }
};
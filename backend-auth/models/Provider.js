const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    
    // Información básica (Paso 1)
    category: {
        type: String,
        enum: ['barbero', 'delivery', 'transporte'],
        required: true
    },
    description: {
        type: String,
        required: true,
        maxLength: 500
    },
    services: {
        type: [String],
        required: true,
        validate: {
            validator: function(array) {
                return array.length > 0;
            },
            message: 'Debe seleccionar al menos un servicio'
        }
    },
    customServices: {
        type: [String], // Para servicios personalizados
        default: []
    },
    basePrice: {
        type: Number,
        required: true,
        min: 0
    },
    
    // Cobertura (Paso 2)
    coverage: {
        departments: {
            type: [String],
            required: true,
            validate: {
                validator: function(array) {
                    return array.length > 0;
                },
                message: 'Debe seleccionar al menos un departamento'
            }
        },
        municipalities: {
            type: [String],
            required: true
        }
    },
    
    // Horarios (Paso 2)
    schedule: {
        monday: {
            available: {type: Boolean, default: true},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '18:00'}
        },
        tuesday: {
            available: {type: Boolean, default: true},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '18:00'}
        },
        wednesday: {
            available: {type: Boolean, default: true},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '18:00'}
        },
        thursday: {
            available: {type: Boolean, default: true},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '18:00'}
        },
        friday: {
            available: {type: Boolean, default: true},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '18:00'}
        },
        saturday: {
            available: {type: Boolean, default: false},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '15:00'}
        },
        sunday: {
            available: {type: Boolean, default: false},
            start: {type: String, default: '08:00'},
            end: {type: String, default: '15:00'}
        }
    },
    
    // Redes sociales (Paso 3 - opcional)
    socialMedia: {
        instagram: {type: String, default: ''},
        facebook: {type: String, default: ''},
        tiktok: {type: String, default: ''},
        whatsapp: {type: String} // Se puede tomar del phone del User
    },
    
    // Estado del proveedor
    isActive: {type: Boolean, default: true}, // Toggle disponible/no disponible
    profileImage: {type: String, default: ''}, // URL de la imagen
    
    // Metadatos
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
});

// Middleware para actualizar updatedAt
providerSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

const Provider = mongoose.model('Provider', providerSchema);

module.exports = Provider;
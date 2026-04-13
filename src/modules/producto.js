const mongoose = require('mongoose'); // Importa mongoose para usar Decimal128 en el esquema
const { Schema, model } = mongoose; // Importa las funciones Schema y model de mongoose para definir esquemas y modelos de datos

// Define el esquema del modelo Producto
const ProductoSchema = Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'] // Define que el campo nombre es obligatorio
    },
    sku: {
        type: String,
        required: [true, 'El SKU es obligatorio'], // Define que el campo sku es obligatorio
        unique: true // El SKU es un código único de inventario
    },
    precio: {
        type: mongoose.Schema.Types.Decimal128, // Decimal128 para mayor precisión en precios
        required: [true, 'El precio es obligatorio'] // Define que el campo precio es obligatorio
    },
    stock: {
        type: Number, // Int32 - Cantidad disponible en inventario
        required: [true, 'El stock es obligatorio'], // Define que el campo stock es obligatorio
        min: [0, 'El stock no puede ser negativo'] // Validación: el stock mínimo es 0
    },
    categoria: {
        type: String,
        required: [true, 'La categoría es obligatoria'] // Define que el campo categoría es obligatorio
    },
    estado: {
        type: Boolean,
        default: true, // Define el valor por defecto del campo estado como true (activo)
        required: [true, 'El estado es obligatorio'] // Define que el campo estado es obligatorio
    }
});

// Sobrescribe el método toJSON para transformar precio (Decimal128) a número legible
ProductoSchema.set('toJSON', {
    transform: (doc, ret) => {
        if (ret.precio) {
            ret.precio = parseFloat(ret.precio.toString()); // Convierte Decimal128 a número
        }
        return ret;
    }
});

// Crea y exporta el modelo Producto a partir del esquema ProductoSchema
module.exports = model('Producto', ProductoSchema);

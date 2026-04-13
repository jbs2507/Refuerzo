const { response } = require('express');

// 🔥 CORRECCIÓN IMPORTANTE (ruta correcta al modelo)
const Producto = require('../modules/producto');

// 🔹 GET - Listar productos
const productosGet = async (req, res = response) => {
    try {
        const productos = await Producto.find();

        res.json({
            productos
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error al obtener productos'
        });
    }
};

// 🔹 POST - Crear producto
const productosPost = async (req, res = response) => {
    const { nombre, sku, precio, stock, categoria, estado } = req.body;

    try {
        // 🔥 Validación básica
        if (!nombre || !sku || !precio || stock === undefined || !categoria) {
            return res.status(400).json({
                msg: 'Todos los campos son obligatorios'
            });
        }

        const producto = new Producto({
            nombre,
            sku,
            precio,
            stock,
            categoria,
            estado
        });

        await producto.save();

        res.status(201).json({
            msg: 'Producto registrado',
            producto
        });

    } catch (error) {
        console.log(error);

        // 🔥 Validación mongoose
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                msg: Object.values(error.errors).map(e => e.message)
            });
        }

        // 🔥 SKU duplicado
        if (error.code === 11000) {
            return res.status(400).json({
                msg: 'El SKU ya existe en la base de datos'
            });
        }

        res.status(500).json({
            msg: 'Error al registrar producto'
        });
    }
};

// 🔹 PUT - Actualizar producto por SKU
const productosPut = async (req, res = response) => {
    const { sku } = req.query;
    const { nombre, precio, stock, categoria, estado } = req.body;

    try {
        // 🔥 Validar SKU
        if (!sku) {
            return res.status(400).json({
                msg: 'El SKU es obligatorio'
            });
        }

        const producto = await Producto.findOneAndUpdate(
            { sku },
            { nombre, precio, stock, categoria, estado },
            { new: true }
        );

        // 🔥 Validar si existe
        if (!producto) {
            return res.status(404).json({
                msg: 'Producto no encontrado'
            });
        }

        res.json({
            msg: 'Producto modificado',
            producto
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Error al actualizar producto'
        });
    }
};

// 🔹 DELETE - Eliminar producto por SKU
const productosDelete = async (req, res = response) => {
    const { sku } = req.query;

    try {
        // 🔥 Validar SKU
        if (!sku) {
            return res.status(400).json({
                msg: 'El SKU es obligatorio'
            });
        }

        const producto = await Producto.findOneAndDelete({ sku });

        // 🔥 Validar si existe
        if (!producto) {
            return res.status(404).json({
                msg: 'Producto no encontrado'
            });
        }

        res.json({
            msg: 'Producto eliminado',
            producto
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Error al eliminar producto'
        });
    }
};

module.exports = {
    productosGet,
    productosPost,
    productosPut,
    productosDelete
};
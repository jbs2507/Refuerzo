const { response } = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Usuario = require('../modules/usuario');

// 🔹 REGISTER
const register = async (req, res = response) => {
    const { nombre, correo, password } = req.body;

    try {
        // 🔥 Validar campos obligatorios
        if (!nombre || !correo || !password) {
            return res.status(400).json({
                msg: 'Todos los campos son obligatorios'
            });
        }

        // 🔥 Verificar si ya existe el correo
        const existe = await Usuario.findOne({ correo });
        if (existe) {
            return res.status(400).json({
                msg: 'El correo ya está registrado'
            });
        }

        // 🔥 Crear usuario
        const usuario = new Usuario({ nombre, correo, password });

        // 🔐 Encriptar contraseña
        const salt = bcrypt.genSaltSync(10);
        usuario.password = bcrypt.hashSync(password, salt);

        await usuario.save();

        res.status(201).json({
            msg: 'Usuario registrado',
            usuario
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Error en el servidor'
        });
    }
};

// 🔹 LOGIN
const login = async (req, res = response) => {
    const { correo, password } = req.body;

    try {
        // 🔥 Validar campos
        if (!correo || !password) {
            return res.status(400).json({
                msg: 'Correo y contraseña son obligatorios'
            });
        }

        // 🔍 Buscar usuario
        const usuario = await Usuario.findOne({ correo });
        if (!usuario) {
            return res.status(400).json({
                msg: 'Usuario no existe'
            });
        }

        // 🔐 Validar contraseña
        const validPassword = bcrypt.compareSync(password, usuario.password);
        if (!validPassword) {
            return res.status(400).json({
                msg: 'Contraseña incorrecta'
            });
        }

        // 🔑 Generar token
        const token = jwt.sign(
            { uid: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '4h' }
        );

        res.json({
            msg: 'Login exitoso',
            usuario,
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Error en el servidor'
        });
    }
};

module.exports = {
    register,
    login
};
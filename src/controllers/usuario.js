const { response } = require('express');
const Usuario = require('../modules/usuario');

// GET usuarios
const usuariosGet = async (req, res = response) => {
    const usuarios = await Usuario.find();

    res.json({
        usuarios
    });
};

// DELETE usuario
const usuariosDelete = async (req, res = response) => {
    const { id } = req.params;

    const usuario = await Usuario.findByIdAndDelete(id);

    res.json({
        msg: 'Usuario eliminado',
        usuario
    });
};

module.exports = {
    usuariosGet,
    usuariosDelete
};
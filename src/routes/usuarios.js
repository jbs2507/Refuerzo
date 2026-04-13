const { Router } = require('express');
const router = Router();

const { usuariosGet } = require('../controllers/usuario');

router.get('/', usuariosGet);

module.exports = router;
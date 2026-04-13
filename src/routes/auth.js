const { Router } = require('express');
const router = Router();

const { register, login } = require('../controllers/auth');

// ❌ SIN paréntesis
router.post('/register', register);
router.post('/login', login);

module.exports = router;
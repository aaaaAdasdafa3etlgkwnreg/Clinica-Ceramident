// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta: POST /api/auth/register-paciente
// Uso: Para que un nuevo usuario se registre como paciente
router.post('/register-paciente', authController.registerPaciente);

// Ruta: POST /api/auth/login
// Uso: Para iniciar sesión como paciente o administrador
router.post('/login', authController.login);

module.exports = router;
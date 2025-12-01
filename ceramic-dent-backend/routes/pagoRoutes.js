// routes/pagoRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const pagoController = require('../controllers/pagoController');

// Rutas para pagos (solo accesibles por Administrador)
// POST /api/pagos/registrar : Registrar un pago a una cita (CRUD: Create)
router.post('/registrar', authMiddleware, pagoController.registrarPago);

// GET /api/pagos : Listar todos los pagos (CRUD: Read)
router.get('/', authMiddleware, pagoController.getPagos);

module.exports = router;
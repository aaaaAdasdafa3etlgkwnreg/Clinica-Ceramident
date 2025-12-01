// routes/recomendacionRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const recomendacionController = require('../controllers/recomendacionController');

// Ruta: POST /api/recomendaciones (Requiere autenticación)
router.post('/', authMiddleware, recomendacionController.guardarRecomendacion);

module.exports = router;
// routes/citasRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const citaController = require('../controllers/citaController');

// Rutas públicas
router.get('/servicios', citaController.getServicios); 

// Rutas protegidas (Requieren autenticación JWT)
router.post('/', authMiddleware, citaController.crearCita); 
router.get('/', authMiddleware, citaController.getCitasUsuario);
router.put('/:id', authMiddleware, citaController.actualizarCita); 
router.delete('/:id', authMiddleware, citaController.eliminarCita); 

module.exports = router;
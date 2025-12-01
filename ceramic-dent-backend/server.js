const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/database');

// --- Importación de Rutas ---
const authRoutes = require('./routes/authRoutes');
const recomendacionRoutes = require('./routes/recomendacionRoutes');
const citasRoutes = require('./routes/citasRoutes');
const pagoRoutes = require('./routes/pagoRoutes'); // <--- AÑADIDO: Rutas de Pagos

// Cargar variables de entorno
require('dotenv').config();

const app = express();

// --- Middlewares Globales ---
app.use(cors()); // Permite el acceso desde el frontend (Angular)
app.use(express.json({ extended: false })); // Permite leer el body JSON

// -------------------------------------------------------------
// IMPORTE DE MODELOS (Asegura que Sequelize conozca y cree todas las tablas)
// NOTA: Es crucial que todos los modelos estén importados aquí.
require('./models/Usuario');
require('./models/Paciente');
require('./models/Administrador');
require('./models/Servicio');     
require('./models/Cita');
require('./models/Recomendacion'); 
require('./models/Pago'); // <--- AÑADIDO: Modelo de Pago
// -------------------------------------------------------------


// Conectar a la base de datos y sincronizar modelos
connectDB(); 

// --- Definición de Rutas de la API ---
// Estructura: /api/modulo
app.use('/api/auth', authRoutes); // Login y Registro
app.use('/api/recomendaciones', recomendacionRoutes); // HU03
app.use('/api/citas', citasRoutes); // Módulo de Citas
app.use('/api/pagos', pagoRoutes); // Módulo de Pagos

// Ruta de prueba
app.get('/', (req, res) => res.send('API de Ceramic Dent D&O corriendo.'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));444
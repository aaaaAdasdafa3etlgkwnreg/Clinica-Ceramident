
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3307, 
    dialect: 'mysql',
    logging: false
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la Base de Datos establecida con éxito con usuario:', process.env.DB_USER);
    
    await sequelize.sync({ alter: true }); 
    console.log(' Tablas de la Base de Datos sincronizadas.');

  } catch (error) {
    console.error(' Error al conectar a la Base de Datos:', error.message);

    if (error.original && error.original.code === 'ER_ACCESS_DENIED_ERROR') {
        console.error(' Verifica que el usuario "root1" y la contraseña sean correctos en XAMPP/MySQL.');
    }
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
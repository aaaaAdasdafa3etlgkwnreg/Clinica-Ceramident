// models/Usuario.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  idUsuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  correo: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true, // Debe ser único (Seguridad)
  },
  telefono: {
    type: DataTypes.STRING(20),
  },
  direccion: {
    type: DataTypes.STRING(200),
  },
  usuarioLogin: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true, // Debe ser único (Login)
  },
  contraseña: { 
    type: DataTypes.STRING(255), // String largo para el hash de Bcrypt (Seguridad)
    allowNull: false,
  },
}, {
  tableName: 'Usuario', // Nombre exacto de la tabla en MySQL
  timestamps: false,     // Evita que Sequelize añada createdAt y updatedAt
});

module.exports = Usuario;
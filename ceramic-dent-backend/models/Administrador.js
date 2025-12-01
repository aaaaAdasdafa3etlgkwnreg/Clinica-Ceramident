// models/Administrador.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Usuario = require('./Usuario'); 

const Administrador = sequelize.define('Administrador', {
  idAdministrador: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  area: {
    type: DataTypes.STRING(80),
  },
  cargo: {
    type: DataTypes.STRING(80),
  },
  fechaRegistro: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'Administrador',
  timestamps: false,
});

Administrador.belongsTo(Usuario, { foreignKey: 'idUsuario' });
Usuario.hasOne(Administrador, { foreignKey: 'idUsuario' });

module.exports = Administrador;
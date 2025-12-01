// models/Cita.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Paciente = require('./Paciente');
const Administrador = require('./Administrador'); 
const Servicio = require('./Servicio');

const Cita = sequelize.define('Cita', {
  idCita: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  descripcion: {
    type: DataTypes.STRING(200),
  },
  estado: {
    type: DataTypes.STRING(50), 
    defaultValue: 'Pendiente',
  },
  fecha: {
    type: DataTypes.DATE, 
  },
}, {
  tableName: 'Cita',
  timestamps: false,
});

Cita.belongsTo(Paciente, { foreignKey: 'idPaciente' });
Cita.belongsTo(Administrador, { foreignKey: 'idAdministrador' });
Cita.belongsTo(Servicio, { foreignKey: 'idServicio' });

module.exports = Cita;
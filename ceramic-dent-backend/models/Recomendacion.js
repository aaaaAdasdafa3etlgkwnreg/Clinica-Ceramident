// models/Recomendacion.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Paciente = require('./Paciente'); 

const Recomendacion = sequelize.define('Recomendacion', {
  idRecomendacion: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  textoRecomendacion: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  fechaRegistro: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
}, {
  tableName: 'Recomendacion',
  timestamps: false,
});

// Relación: Una Recomendacion pertenece a un Paciente (FK: idPaciente)
Recomendacion.belongsTo(Paciente, { foreignKey: 'idPaciente' });

module.exports = Recomendacion;
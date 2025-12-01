// models/Paciente.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Usuario = require('./Usuario'); // Necesitamos el modelo Usuario

const Paciente = sequelize.define('Paciente', {
  idPaciente: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  dni: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
  },
  fechaNacimiento: {
    type: DataTypes.DATEONLY,
  },
  genero: {
    type: DataTypes.STRING(20),
  },
  // Sequelize crea automáticamente la columna idUsuario
}, {
  tableName: 'Paciente',
  timestamps: false,
});

// Definir la relación: Paciente pertenece a Usuario (FK: idUsuario)
// Esto crea automáticamente la llave foránea idUsuario en la tabla Paciente
Paciente.belongsTo(Usuario, { foreignKey: 'idUsuario' });
Usuario.hasOne(Paciente, { foreignKey: 'idUsuario' });

module.exports = Paciente;
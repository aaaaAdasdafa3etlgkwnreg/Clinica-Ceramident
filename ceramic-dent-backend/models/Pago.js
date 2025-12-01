// models/Pago.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Cita = require('./Cita'); 

const Pago = sequelize.define('Pago', {
  idPago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  monto: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  metodoPago: {
    type: DataTypes.STRING(50), // Ej: Tarjeta, Efectivo, Transferencia
    allowNull: false,
  },
  fechaPago: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  estado: {
    type: DataTypes.STRING(50), // Ej: Pagado, Pendiente, Fallido
    defaultValue: 'Pagado',
  },
  // idCita se añadirá automáticamente por la relación
}, {
  tableName: 'Pago',
  timestamps: false,
});

// Relación: Un Pago pertenece a una Cita (1:1)
Pago.belongsTo(Cita, { foreignKey: 'idCita' });
// Aseguramos la unicidad: una cita solo puede tener un registro de pago
Pago.belongsTo(Cita, { foreignKey: 'idCita', unique: true }); 

module.exports = Pago;
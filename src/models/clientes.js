const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require("../config/conexion");

const Cliente = sequelize.define(
  'Cliente',
  {
    // Model attributes are defined here
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    empressa: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    telefoo: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },    
    Notas: {
      type: DataTypes.TEXT,
      allowNull: true
    },
  },
  {
    // Other model options go here
  },
);

Cliente.sync();

module.exports = Cliente;
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require("../config/conexion");

const Producto = sequelize.define(
  'Productos',
  {
    // Model attributes are defined here
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    precio: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    stock: {
      type: DataTypes.TEXT,
      allowNull: true
    },
     imagen: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
  },
  {
    // Other model options go here
  },
);

Producto.sync();

module.exports = Producto;
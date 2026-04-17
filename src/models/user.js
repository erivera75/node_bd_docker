const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require("./../config/conexion");

const User = sequelize.define(
  'User',
  {
    // Model attributes are defined here
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(250),
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING(250),
      allowNull: false,
    },
  },
  {
    // Other model options go here
  },
);

User.sync();

module.exports = User;
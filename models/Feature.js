const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Feature = sequelize.define('Feature', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  link: { type: DataTypes.STRING, allowNull: true },
  image: { type: DataTypes.TEXT, allowNull: false },
  position: { 
    type: DataTypes.ENUM('large', 'wide', 'small-1', 'small-2'), 
    allowNull: false 
  },
});

module.exports = Feature;

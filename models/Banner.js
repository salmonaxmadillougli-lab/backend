const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Banner = sequelize.define('Banner', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: true },
  subtitle: { type: DataTypes.STRING, allowNull: true },
  link: { type: DataTypes.STRING, allowNull: true },
  image: { type: DataTypes.TEXT, allowNull: false },
  logo: { type: DataTypes.STRING, allowNull: true }, // For the small logo like Apple
});

module.exports = Banner;

const { all } = require("axios");
const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Admin = sequelize.define(
    "admins",
    {
      adminId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      adminName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      adminEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      adminPassword: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("Admin", "SuperAdmin"),
        allowNull: false,
      },
      adminphoto: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      timestamps: false,
    }
  );
  return Admin;
};

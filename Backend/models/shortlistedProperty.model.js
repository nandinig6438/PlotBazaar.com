module.exports = (sequelize, DataTypes) => {
  const ShortlistedProperty = sequelize.define(
    "shortlisted_properties",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      propertyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "properties",
          key: "propertyId",
        },
        onDelete: "CASCADE",
      },
    },
    {
      timestamps: true, 
    }
  );

  return ShortlistedProperty;
};

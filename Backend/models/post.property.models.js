const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Property = sequelize.define(
    "properties",
    {
      // ---------- Common ----------
      propertyId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users", // name of the users table
          key: "id",
        },
      },

      // ---------- Basic Details ----------
      purpose: {
        type: DataTypes.ENUM("sell", "rent/lease"),
        allowNull: true,
      },
      propertyType: {
        type: DataTypes.ENUM(
          "residential",
          "commercial",
          "agriculture",
          "industrial"
        ),
        allowNull: true,
      },
      category: DataTypes.STRING,
      ownerName: {
        type: DataTypes.STRING(100),
      },
      contactNumber: {
        type: DataTypes.STRING,
        validate: {
          len: [10, 15], // basic mobile format
        },
      },
      alternateNumber: DataTypes.STRING,
      email: {
        type: DataTypes.STRING,
        validate: {
          isEmail: true,
        },
      },
      passportPhoto: DataTypes.TEXT,

      // ---------- Location Details ----------
      city: DataTypes.STRING,
      locality: DataTypes.STRING,
      subLocality: DataTypes.STRING,
      apartmentSociety: DataTypes.STRING,
      plotNumber: DataTypes.STRING,
      pinCode: DataTypes.STRING,

      // ---------- Property Profile ----------
      plotArea: DataTypes.STRING,
      builtArea: DataTypes.STRING,
      length: DataTypes.STRING,
      breadth: DataTypes.STRING,
      facing: DataTypes.STRING,
      floors: DataTypes.STRING,
      numberOfBedrooms: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      bathrooms: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      furnishing: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      availableFor: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      floorNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      openSides: DataTypes.STRING,
      clearTitle: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      registryAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      taxReceiptsAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      anyDispute: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      boundaryWall: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      construction: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      possession: DataTypes.STRING,
      ownership: DataTypes.STRING,
      age: DataTypes.STRING,

      // ---------- Media & Amenities ----------
      photos: {
        type: DataTypes.JSON, // Array of { name, uri, size? }
        defaultValue: [],
      },
      videos: {
        type: DataTypes.JSON, // Array of { name, uri, size? }
        defaultValue: [],
      },
      documents: {
        type: DataTypes.JSON, // Array of { name, uri, size? }
        defaultValue: [],
      },
      amenities: {
        type: DataTypes.JSON,
        defaultValue: [],
      },
      facilities: {
        type: DataTypes.JSON,
        defaultValue: [],
      },

      // ---------- Pricing Details ----------
      expectedPrice: DataTypes.STRING,
      pricePerSqFt: DataTypes.STRING,
      priceInWords: DataTypes.STRING,
      loanApproved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      allInclusivePrice: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      taxGovtCharges: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      priceNegotiable: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      agreeTD: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      agreeCommu: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      description: DataTypes.TEXT,
    },
    {
      timestamps: true, // adds createdAt and updatedAt
      indexes: [
        { fields: ['city'] },//Property.findAll({ where: { city: "Mumbai" } });
        { fields: ['propertyType'] },
        { fields: ['purpose'] },
      ],
    }
  );

  return Property;
};

const Sequelize = require('sequelize');
const dbName = 'plotbazaardb';
const dbUser = 'root';
const dbPassword = 'root';
require('dotenv').config(); // This should be at the top
 const { DataTypes } = require("sequelize");
 const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
     host: 'localhost',
     port: 3306,
     dialect: 'mysql',
     logging: false,
    });
    
const db = {};
// db.User = User;
// db.Property = Property;


//Models-Tables
db.User = require('./models/user.model')(sequelize, Sequelize.DataTypes);
db.Property = require('./models/post.property.models')(sequelize, Sequelize.DataTypes);
db.Enquiry = require('./models/Enquiry.model')(sequelize, Sequelize.DataTypes);
db.Admin = require('./models/Admin.model')(sequelize, Sequelize.DataTypes);
db.ShortlistedProperty = require('./models/shortlistedProperty.model')(sequelize, Sequelize.DataTypes);


db.User.hasMany(db.Property, { foreignKey: 'userId', as: 'properties' });
db.Property.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

// Shortlist associations
db.User.belongsToMany(db.Property, {
  through: db.ShortlistedProperty,
  foreignKey: 'userId',
  otherKey: 'propertyId',
  as: 'shortlistedProperties'
});

db.Property.belongsToMany(db.User, {
  through: db.ShortlistedProperty,
  foreignKey: 'propertyId',
  otherKey: 'userId',
  as: 'shortlistedByUsers'
});

// Direct associations for ShortlistedProperty
db.ShortlistedProperty.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });
db.ShortlistedProperty.belongsTo(db.Property, { foreignKey: 'propertyId', as: 'property' });

// ✅ Export everything
db.Sequelize = Sequelize;
db.sequelize = sequelize;
// For development only!
(async () => {
  try {
    await db.sequelize.sync({ alter: true });
    console.log('Database synced with new fields!');
  } catch (error) {
    console.error('Sync failed:', error);
  }
})();

module.exports = db;



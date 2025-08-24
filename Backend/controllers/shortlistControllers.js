const db = require("../db.config");
const ShortlistedProperty = db.ShortlistedProperty;
const Property = db.Property;
const User = db.User;

async function addToShortlist(req, res) {
  const { propertyId } = req.body;
  const userId = req.user.id; // Get user ID from JWT token
  
  try {
    // Check if property exists
    const property = await Property.findByPk(propertyId);
   if (!property) {
  return res.status(404).json({ error: 'Property not found' });
}
 // Check if already shortlisted
   const existing = await ShortlistedProperty.findOne({ where: { userId, propertyId } });
if (existing) {
  console.log("it is existing already shortisted property")
  return res.status(400).json({ error: 'Property already shortlisted' });
}

    await ShortlistedProperty.create({ userId, propertyId });
    res.json({ success: true, message: 'Property added to shortlist' });
     console.log("userid and propid is of added property", userId, propertyId)
  } catch (err) {
    console.error('Error adding to shortlist:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function removeFromShortlist(req, res) {
  const { propertyId } = req.body;
  const userId = req.user.id; // Get user ID from JWT token
  console.log("userid and propid is of removed property", userId, propertyId)
  try {
    const result = await ShortlistedProperty.destroy({ 
      where: { userId, propertyId } 
    });
    
    if (result === 0) {
      return res.status(404).json({ error: 'Property not found in shortlist' });
    }
    
    res.json({ success: true, message: 'Property removed from shortlist' });
  } catch (err) {
    console.error('Error removing from shortlist:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function getShortlistedProperties(req, res) {
  const userId = req.user.id; // Get user ID from JWT token
  
  try {
    const shortlistedProperties = await ShortlistedProperty.findAll({
      where: { userId },
      include: [{
        model: Property,
        as: 'property',
        include: [{
          model: User,
          as: 'user',
          attributes: ['name', 'phone', 'email']
        }]
      }]
    });

    const properties = shortlistedProperties.map(item => item.property);
    res.json({ 
      success: true, 
      properties,
      count: properties.length 
    });
  } catch (err) {
    console.error('Error fetching shortlisted properties:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function getShortlistedPropertyIds(req, res) {
  const userId = req.user.id; // Get user ID from JWT token
  
  try {
    const shortlistedProperties = await ShortlistedProperty.findAll({
      where: { userId },
      attributes: ['propertyId']
    });

    const propertyIds = shortlistedProperties.map(item => item.propertyId);
    res.json({ 
      success: true, 
      propertyIds 
    });
  } catch (err) {
    console.error('Error fetching shortlisted property IDs:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = {
  addToShortlist,
  removeFromShortlist,
  getShortlistedProperties,
  getShortlistedPropertyIds
};
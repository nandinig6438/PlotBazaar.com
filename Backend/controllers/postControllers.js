const db = require("../db.config");
const Property = db.Property;
const authenticateToken = require("../middleware/auth.js");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const multer = require("multer");
const upload = require("../middleware/multer");
const { uploadToCloudinary } = require('../index.js');
const nodemailer = require('nodemailer');
const otpStore = new Map(); // key: email, value: otp



async function createProperty(req, res) {
  try {
    console.log("Authenticated User ID:", req.user.id);
    console.log("Received Body:", req.body);
    console.log("Received files:", req.files);
    if (!req.files || Object.keys(req.files).length === 0) {
      console.log("No files received by Multer!");
      return res.status(400).json({ error: 'No files received by backend.' });
    }
    const userId = req.user.id;

    // Parse JSON fields
    const parseJSON = (value, fallback = {}) => {
      try {
        return typeof value === "string" ? JSON.parse(value) : value;
      } catch {
        return fallback;
      }
    };
    const basicDetails = parseJSON(req.body.basicDetails);
    const locationDetails = parseJSON(req.body.locationDetails);
    const propertyProfile = parseJSON(req.body.propertyProfile);
    const pricingDetails = parseJSON(req.body.pricingDetails);
    const mediaAmenities = parseJSON(req.body.mediaAmenities, {});
    const amenities = mediaAmenities.amenities || [];
    const facilities = mediaAmenities.facilities || [];

    // --- Upload Photos to Cloudinary ---
    const photos = [];
    if (req.files?.photos) {
      for (const file of req.files.photos) {
        try {
          const uploaded = await uploadToCloudinary(file.buffer, 'properties/photos', 'image');
          photos.push({
            name: file.originalname,
            uri: uploaded.secure_url,
            size: file.size,
            type: file.mimetype,
          });
        } catch (error) {
          console.error('Cloudinary upload error (photo):', error);
        }
      }
    }

    // --- Upload Videos to Cloudinary ---
    const videos = [];
    if (req.files?.videos) {
      for (const file of req.files.videos) {
        try {
          const uploaded = await uploadToCloudinary(file.buffer, 'properties/videos', 'video');
          videos.push({
            name: file.originalname,
            uri: uploaded.secure_url,
            size: file.size,
            type: file.mimetype,
          });
        } catch (error) {
          console.error('Cloudinary upload error (video):', error);
        }
      }
    }

    // --- Upload Documents to Cloudinary ---
    const documents = [];
    if (req.files?.documents) {
      for (const file of req.files.documents) {
        try {
          const uploaded = await uploadToCloudinary(file.buffer, 'properties/documents', 'auto');
          documents.push({
            name: file.originalname,
            uri: uploaded.secure_url,
            size: file.size,
            type: file.mimetype,
          });
        } catch (error) {
          console.error('Cloudinary upload error (document):', error);
        }
      }
    }

    // --- Create and save property in DB ---
    const property = await db.Property.create({
      userId,
      // --- Basic Details ---
      purpose: basicDetails.purpose,
      propertyType: basicDetails.propertyType,
      category: basicDetails.category,
      ownerName: basicDetails.ownerName,
      contactNumber: basicDetails.contactNumber,
      alternateNumber: basicDetails.alternateNumber,
      email: basicDetails.email,
      passportPhoto: basicDetails.passportPhoto,
      // --- Location Details ---
      city: locationDetails.city,
      locality: locationDetails.locality,
      subLocality: locationDetails.subLocality,
      apartmentSociety: locationDetails.apartmentSociety,
      plotNumber: locationDetails.plotNumber,
      pinCode: locationDetails.pinCode,
      // --- Property Profile ---
      plotArea: propertyProfile.plotArea,
      builtArea: propertyProfile.builtArea,
      length: propertyProfile.length,
      breadth: propertyProfile.breadth,
      facing: propertyProfile.facing,
      floors: propertyProfile.floors,
      floorNumber:propertyProfile.floorNumber,
      furnishing: propertyProfile.furnishing,
      availableFor: propertyProfile.availableFor,
      bathrooms: propertyProfile.bathrooms,
      numberOfBedrooms: propertyProfile.numberOfBedrooms,
      openSides: propertyProfile.openSides,
      clearTitle: propertyProfile.clearTitle,
      registryAvailable: propertyProfile.registryAvailable,
      taxReceiptsAvailable: propertyProfile.taxReceiptsAvailable,
      anyDispute: propertyProfile.anyDispute,
      boundaryWall: propertyProfile.boundaryWall,
      construction: propertyProfile.construction,
      possession: propertyProfile.possession,
      ownership: propertyProfile.ownership,
      age: propertyProfile.age,
      // --- Pricing Details ---
      expectedPrice: pricingDetails.expectedPrice,
      pricePerSqFt: pricingDetails.pricePerSqFt,
      priceInWords: pricingDetails.priceInWords,
      loanApproved: pricingDetails.loanApproved,
      allInclusivePrice: pricingDetails.allInclusivePrice,
      taxGovtCharges: pricingDetails.taxGovtCharges,
      priceNegotiable: pricingDetails.priceNegotiable,
      agreeTD: pricingDetails.agreeTD,
      agreeCommu: pricingDetails.agreeCommu,
      description: pricingDetails.description,
      // --- Arrays ---
      amenities,
      facilities,
      // --- Media ---
      photos,
      videos,
      documents,
    });

    return res.status(201).json({
      success: true,
      message: "Property created successfully",
      property,
    });
  } catch (error) {
    console.error("Create property error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create property",
      error: error.message,
    });
  }
}

// GET /api/properties?city=Delhi&purpose=sell

async function getPropertiesByFilter(req, res) {
  try {
    const { city, propertyType, purpose, userId } = req.query;

    const filter = {};
    if (city) filter.city = city;
    if (propertyType) filter.propertyType = propertyType;
    if (purpose) filter.purpose = purpose;
    if (userId) filter.userId = userId;

    const properties = await db.Property.findAll({
      where: filter,
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties,
    });
  } catch (error) {
    console.error("Get properties error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch properties",
      error: error.message,
    });
  }
}
async function getAllListedProperties(req, res) {
  try {
    const properties = await db.Property.findAll({
      order: [['createdAt', 'DESC']], // optional: newest first
    });

    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getPropertyPostedBYUser(req, res) {
  console.log("getpropertyPostedBYUser called");
  try {
    const userId = req.user.id;
    console.log("Fetching properties for user ID:", userId); 
    const properties = await db.Property.findAll({
      where: { userId },
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function getPropertyById(req, res) {
  try{
 const { id } = req.params;
 console.log("Fetching property with ID:", id);
  const property = await Property.findOne({ where: { propertyId: id } });
  res.json({ property });
  }
 catch(error){
  res.status(500).json({ error: error.message });
 }
};

// PUT /api/properties/:id
async function updateProperty(req, res) {
  try {
    const propertyId = req.params.id;

    // Optional: check if property exists
    const property = await db.Property.findByPk(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    // Parse nested JSON if sent as strings (e.g., from multipart/form-data)
    const parseJSON = (value, fallback = {}) => {
      try {
        return typeof value === "string" ? JSON.parse(value) : value;
      } catch {
        return fallback;
      }
    };

    const basicDetails = parseJSON(req.body.basicDetails);
    const locationDetails = parseJSON(req.body.locationDetails);
    const propertyProfile = parseJSON(req.body.propertyProfile);
    const pricingDetails = parseJSON(req.body.pricingDetails);
    const amenities = parseJSON(req.body.amenities, []);
    const facilities = parseJSON(req.body.facilities, []);

    await property.update({
      // --- Basic Details ---
      purpose: basicDetails.purpose,
      propertyType: basicDetails.propertyType,
      category: basicDetails.category,
      ownerName: basicDetails.ownerName,
      contactNumber: basicDetails.contactNumber,
      alternateNumber: basicDetails.alternateNumber,
      email: basicDetails.email,
      passportPhoto: basicDetails.passportPhoto,

      // --- Location ---
      city: locationDetails.city,
      locality: locationDetails.locality,
      subLocality: locationDetails.subLocality,
      apartmentSociety: locationDetails.apartmentSociety,
      plotNumber: locationDetails.plotNumber,
      pinCode: locationDetails.pinCode,

      // --- Profile ---
      plotArea: propertyProfile.plotArea,
      builtArea: propertyProfile.builtArea,
      length: propertyProfile.length,
      breadth: propertyProfile.breadth,
      facing: propertyProfile.facing,
      floors: propertyProfile.floors,
      floorNumber:propertyProfile.floorNumber,
      furnishing: propertyProfile.furnishing,
      availableFor: propertyProfile.availableFor,
      bathrooms: propertyProfile.bathrooms,
      numberOfBedrooms: propertyProfile.numberOfBedrooms,
      openSides: propertyProfile.openSides,
      clearTitle: propertyProfile.clearTitle,
      registryAvailable: propertyProfile.registryAvailable,
      taxReceiptsAvailable: propertyProfile.taxReceiptsAvailable,
      anyDispute: propertyProfile.anyDispute,
      boundaryWall: propertyProfile.boundaryWall,
      construction: propertyProfile.construction,
      possession: propertyProfile.possession,
      ownership: propertyProfile.ownership,
      age: propertyProfile.age,

      // --- Pricing ---
      expectedPrice: pricingDetails.expectedPrice,
      pricePerSqFt: pricingDetails.pricePerSqFt,
      priceInWords: pricingDetails.priceInWords,
      loanApproved: pricingDetails.loanApproved,
      allInclusivePrice: pricingDetails.allInclusivePrice,
      taxGovtCharges: pricingDetails.taxGovtCharges,
      priceNegotiable: pricingDetails.priceNegotiable,
      agreeTD: pricingDetails.agreeTD,
      agreeCommu: pricingDetails.agreeCommu,
      description: pricingDetails.description,

      // Arrays
      amenities,
      facilities,
    });

    return res.status(200).json({
      success: true,
      message: "Property updated successfully",
      data: property,
    });
  } catch (error) {
    console.error("Update property error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update property",
      error: error.message,
    });
  }
}

async function sendOtp(req, res) {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  otpStore.set(email, otp);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MAIL_ID,
      pass: process.env.MAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.MAIL_ID,
    to: email,
    subject: 'Your OTP for Property Contact Verification',
    text: `Your OTP is ${otp}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Email sending failed:", error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
}

function verifyOtp(req, res) {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, message: "Email and OTP are required" });
  }

  const storedOtp = otpStore.get(email);

  if (storedOtp === otp) {
    otpStore.delete(email); // Clean up after successful match
    res.json({ success: true, message: "OTP verified successfully" });
  } else {
    res.json({ success: false, message: "Invalid or expired OTP" });
  }
}

async function getPropertiesByIds(req, res) {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ properties: [] });
    }
    // Sequelize: find all properties where propertyId is in the ids array
    const properties = await Property.findAll({
      where: {
        propertyId: ids
      }
    });
    res.json({ properties });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createProperty,
  getPropertyById,
  getPropertyPostedBYUser,
  getAllListedProperties,
  updateProperty,
  getPropertiesByFilter,
  sendOtp,
  verifyOtp,
getPropertiesByIds,
};

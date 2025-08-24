const express = require('express');
const cors = require('cors');
const app = express();
const upload = require('./middleware/multer'); // Multer import from middleware
require('dotenv').config();

// Cloudinary setup (use environment variables)
const cloudinary = require('cloudinary').v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Cloudinary upload helper
const uploadToCloudinary = async (buffer, folder, resourceType) => {
  return await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    ).end(buffer);
  });
};

// --- FILE UPLOAD ROUTE (must be before express.json/bodyParser.json) ---
app.post('/api/upload', upload.fields([
  { name: 'photos', maxCount: 10 },
  { name: 'videos', maxCount: 5 },
  { name: 'documents', maxCount: 5 }
]), async (req, res) => {
  try {
    if (!req.files) {
      return res.status(400).json({ error: 'No files received' });
    }
    const results = {};
    for (const [field, files] of Object.entries(req.files)) {
      results[field] = [];
      for (const file of files) {
        let resourceType = 'image';
        if (field === 'videos') resourceType = 'video';
        if (field === 'documents') resourceType = 'raw';
        const result = await uploadToCloudinary(file.buffer, `property-${field}`, resourceType);
        results[field].push(result.secure_url);
      }
    }
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// -----------------------------------------------------------------------

const userRoutes = require('./routes/userRoutes');
const postProperty = require('./routes/postPropertyRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes'); 
const shortlistRoutes = require('./routes/shortlistRoutes');
// const adminRoutes= require('./routes/adminRoutes');

// Replace the default CORS middleware with explicit origins
app.use(cors({
  origin: ['http://localhost:8081', 'http://192.168.1.42:8081'],
  credentials: true,
}));
app.use(express.json());
app.use(require('body-parser').json());//after

app.use('/api', userRoutes);
app.use('/api', postProperty);
app.use('/api', enquiryRoutes); // Enquiry routes
app.use('/api', shortlistRoutes); // Shortlist routes
// app.use('/api' , adminRoutes);  //admin routes
app.use('/uploads', express.static('uploads'));

const db = require('./db.config');//after

db.sequelize.sync()
  .then(() => {
    console.log("Database synced");
  })
  .catch(err => {
    console.error("Error syncing DB:", err);
  });

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

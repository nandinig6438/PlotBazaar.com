const db = require("../db.config");
const Property = db.Property;
const authenticateToken = require("../middleware/auth.js");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const nodemailer = require("nodemailer");
const storeotp={};

async function createEnquiry(req, res) {
  try {
    const { propertyId, id, name, email, phone, userType, message } = req.body;
    const UserId = req.user.id;

    // Send email using Nodemailer
    console.log("Creating enquiry with data:", req.body, "UserId:", UserId);
    // Validate input
    if (
      !propertyId ||
      !UserId ||
      !name ||
      !email ||
      !phone ||
      !userType ||
      !message
    ) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // Create the enquiry
    const enquiry = await db.Enquiry.create({
      propertyId,
      id: UserId,
      name,
      email,
      phone,
      userType,
      message,
    });
    return res.status(201).json({
      success: true,
      message: "Enquiry sends successfully",
    });
  } catch (error) {
    console.error("Error creating enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send enquiry",
      error: "Internal server error.",
    });
  }
}

async function sendOtp(req, res) {
  const { email } = req.body;
  if (!email) {
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  }

  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  console.log("Generated OTP:", otp, "for email:", email);
  const expiresAt = Date.now() + 5 * 60 * 1000;
  // otpStoreEnquiry.set(email, { otp, expiresAt });
  storeotp[email] = { otp, expiresAt , verified: false};
  console.log(Date.now())
  // console.log("Temporary OTP store:", otpStoreEnquiry);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_ID,
      pass: process.env.MAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.MAIL_ID,
    to: email,
    subject: "Your OTP for Property Contact Verification",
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

async function verifyOtp(req, res) {
  if (!storeotp) {
    return res
      .status(500)
      .json({ success: false, message: "OTP store is not initialized" });
  }

  const { email, otp } = req.body;
  console.log("Verifying OTP for email:", email);
  console.log("Received OTP:", otp);

  if (!email || !otp) {
    return res
      .status(400)
      .json({ success: false, message: "Email and OTP are required" });
  }

  const record = storeotp[email];
   
  if (!record) {
    return res
      .status(400)
      .json({
        success: false,
        message: "No OTP found. Please request a new one.",
      });
  }
  console.log(storeotp.expiresAt)
  if (Date.now() > record.expiresAt) {
    // storeotp.delete(email); 
    return res
      .status(400)
      .json({
        success: false,
        message: "OTP expired. Please request a new one.",
      });
  }

  if (record.otp == otp) {
    // storeotp.delete(email); // Clean up after successful match
    storeotp[email].verified = true; // Mark as verified
    res.json({ success: true, message: "OTP verified successfully" });
  } else {
    res.json({
      success: false,
      message: "Invalid or expired OTP from enquiry",
    });
  }
}

async function sendEnquiryEmail(req, res) {
  const { userType, name, email, phone, message, propertyId } = req.body;
   console.log("Sending enquiry email with data:", req.body);
  if (!name || !email || !message || !propertyId) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

console.log("MAIL_ID:", process.env.MAIL_ID);
console.log("MAIL_PASS:", process.env.MAIL_PASS);
console.log("ADMIN_EMAIL:", process.env.ADMIN_EMAIL);



const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_ID,
    pass: process.env.MAIL_PASS,
  }
});

const mailOptions = {
  from: process.env.MAIL_ID,
  to: process.env.ADMIN_EMAIL|| 'nandinigupta048@gmail.com',
  subject: `New Property Enquiry (Property ID: ${propertyId})`,
  html: `
  <h3>New Enquiry Details</h3>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
  <p><strong>User Type:</strong> ${userType}</p>
  <p><strong>Message:</strong> ${message}</p>
  <p><strong>Property ID:</strong> ${propertyId}</p>
  `
};
console.log("Final mail options:", mailOptions);

  try {
    console.log("Sending email to:", process.env.ADMIN_EMAIL);
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Enquiry email sent successfully' });
  } catch (err) {
    console.error('Email send error:', err);
    return res.status(500).json({ success: false, message: 'Failed to send enquiry email' });
  }
};
module.exports = {
  createEnquiry,
  sendOtp,
  verifyOtp,
  sendEnquiryEmail,
};

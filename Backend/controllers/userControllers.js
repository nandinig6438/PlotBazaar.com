const db = require("../db.config");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config(); // Make sure this is before any use of process.env
const JWT_SECRET = process.env.JWT_SECRET;
// const bcrypt = require('bcryptjs');
const User = db.User; // assuming you attached it in db.config.js

async function createUser(req, res) {
  const { fullName, phone, email, password, isAgent } = req.body;

  console.log(fullName, phone, email, password, isAgent);

  try {
    if (!fullName || !phone || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      name: fullName,
      phone,
      email,
      password: hashedPassword,
      isRealAgent: isAgent,
    });

    return res
      .status(200)
      .json({ success: true, message: "Account created successfully" });
  } catch (error) {
    console.error("Error creating account:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
}

async function userLogin(req, res) {
  const { email, password } = req.body;
  console.log(email, password);

  // Step 1: Validate input
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }

  try {
    // Step 2: Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }
    // Step 3: Compare password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" } // token validity
    );

    console.log("This is token", token);

    // Step 4: Return successful login response
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isRealAgent: user.isRealAgent,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function findAllUsers(req, res) {
  const user = await User.findAll({ where: { email } })
    .then((data) => {
      res.send(data);
    })
    .catch((error) => {
      res.status(500).send(error);
    });
}

async function forgetUserPassword(req, res) {
  const { email, newPassword } = req.body;
  console.log(email, newPassword);

  // Step 1: Validate input
  if (!email || !newPassword) {
    return res
      .status(400)
      .json({ success: false, message: "Required fields missing" });
  }

  try {
    // Step 2: Check if user exists
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Step 3: Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Step 4: Update user's password
    await User.update({ password: hashedPassword }, { where: { email } });

    // Step 5: Send response
    res.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    console.error("Forget password error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}
async function deleteUser(req, res) {
  const user = await User.destroy({ where: { email: req.body.email } })
    .then(() => {
      res.send("delete user dara successfully for email:" + req.email);
    })
    .catch(() => {
      res.status(500).send(error);
    });
}

async function changeUserPassword(req, res) {
  try {
    const userId = req.user.id; // assuming auth middleware sets req.user
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Current password is incorrect" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

async function getUserById(req, res) {
  try {
    const { id } = req.params;
    console.log("Fetching user with ID:", id);
    const user = await User.findOne({ where: { id: id } });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

function modifyUser(req, res) {
  try {
   const id = req.user.id 
    const { name, email, phone } = req.body;

    User.update({ name, email, phone }, { where: { id } });
    res.status(200).json({ message: "User updated successfully" });
  } catch {
    res.status(500).json({ error: "Error updating user" });
  }
}
module.exports = {
  createUser,
  userLogin,
  findAllUsers,
  getUserById,
  forgetUserPassword,
  changeUserPassword,
  modifyUser,
  deleteUser,
};

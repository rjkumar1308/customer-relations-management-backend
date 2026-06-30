const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Login
router.post("/login", login);

// Profile
router.get("/profile", auth, getProfile);

// Only Admin can create users
router.post(
  "/register",
  auth,
  authorize("admin"),
  register
);

module.exports = router;
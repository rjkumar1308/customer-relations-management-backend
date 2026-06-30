const express = require("express");

const router = express.Router();

const {
  addPayment,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");

const auth = require("../middleware/authMiddleware");

router.post("/customer/:customerId", auth, addPayment);

// Payment Routes
router.put("/:id", auth, updatePayment);

router.delete("/:id", auth, deletePayment);

module.exports = router;
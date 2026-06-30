const express = require("express");

const router = express.Router();

const {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  getCustomerById,
} = require("../controllers/customerController");

const auth = require("../middleware/authMiddleware");

router.get("/", auth, getCustomers);

router.get("/:id", auth, getCustomerById);

router.post("/", auth, addCustomer);

router.put("/:id", auth, updateCustomer);

router.delete("/:id", auth, deleteCustomer);

module.exports = router;
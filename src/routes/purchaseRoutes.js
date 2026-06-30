const express = require("express");

const router = express.Router();

const {
    addPurchase,
    updatePurchase,
    deletePurchase,
} = require("../controllers/purchaseController");

const auth = require("../middleware/authMiddleware");

router.post("/customer/:customerId", auth, addPurchase);

// Purchase Routes

router.put("/:id", auth, updatePurchase);

router.delete("/:id", auth, deletePurchase);

module.exports = router;
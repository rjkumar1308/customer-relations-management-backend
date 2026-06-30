const Purchase = require("../models/Purchase");

// Add purchase
exports.addPurchase = async (req, res) => {
  try {
    const purchase = await Purchase.create({
      customer: req.params.customerId,
      ...req.body,
    });

    res.status(201).json({
      message: "Purchase added successfully",
      purchase,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Update purchase
exports.updatePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase not found",
      });
    }

    res.status(200).json({
      message: "Purchase updated successfully",
      purchase,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Soft delete purchase
exports.deletePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      {
        status: "inactive",
      },
      {
        new: true,
      }
    );

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase not found",
      });
    }

    res.status(200).json({
      message: "Purchase deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
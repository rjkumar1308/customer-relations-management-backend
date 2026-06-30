const Payment = require("../models/Payment");

// Add payment
exports.addPayment = async (req, res) => {
  try {
    const payment = await Payment.create({
      customer: req.params.customerId,
      ...req.body,
    });

    res.status(201).json({
      message: "Payment added successfully",
      payment,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Update payment
exports.updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found",
      });
    }

    res.status(200).json({
      message: "Payment updated successfully",
      payment,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// Soft delete payment
exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      {
        status: "inactive",
      },
      {
        new: true,
      }
    );

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found",
      });
    }

    res.status(200).json({
      message: "Payment deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const Customer = require("../models/Customer");
const Payment = require("../models/Payment");
const Purchase = require("../models/Purchase");

// // GET Active Customers
// exports.getCustomers = async (req, res) => {
//   try {
//     const customers = await Customer.find({ status: "active" }).sort({
//       createdAt: -1,
//     });

//     res.status(200).json(customers);
//   } catch (err) {
//     res.status(500).json({
//       message: err.message,
//     });
//   }
// };

// GET Dashboard Customers
exports.getCustomers = async (req, res) => {
  try {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const [
      customers,
      recentCustomers,
      purchases,
      payments,
    ] = await Promise.all([
      Customer.find({ status: "active" }).sort({ createdAt: -1 }),
      Customer.countDocuments({
        status: "active",
        createdAt: { $gte: oneMonthAgo },
      }),
      Purchase.find({ status: "active" }),
      Payment.find({ status: "active" }),
    ]);

    // Purchase total by customer
    const purchaseTotals = {};

    purchases.forEach((purchase) => {
      const id = purchase.customer.toString();
      purchaseTotals[id] = (purchaseTotals[id] || 0) + purchase.amount;
    });

    // Payment total by customer
    const paymentTotals = {};

    payments.forEach((payment) => {
      const id = payment.customer.toString();
      paymentTotals[id] = (paymentTotals[id] || 0) + payment.amount;
    });

    const customersWithBalance = customers.map((customer) => {
      const id = customer._id.toString();

      const balanceAmount =
        (purchaseTotals[id] || 0) - (paymentTotals[id] || 0);

      return {
        ...customer.toObject(),
        balanceAmount,
      };
    });

    let totalOutstanding = 0;
    let unpaidInvoices = 0;

    customersWithBalance.forEach((customer) => {
      if (customer.balanceAmount > 0) {
        totalOutstanding += customer.balanceAmount;
        unpaidInvoices++;
      }
    });

    res.status(200).json({
      customers: customersWithBalance,
      summary: {
        totalCustomers: customers.length,
        totalOutstanding,
        recentCustomers,
        unpaidInvoices,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// GET Customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id);
    const payments = await Payment.find({ customer: id, status: "active" }).sort({ date: -1 });
    const purchases = await Purchase.find({ customer: id, status: "active" }).sort({ date: -1 });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const purchaseTotal = purchases.reduce(
      (total, purchase) => total + purchase.amount,
      0
    );
    const paymentTotal = payments.reduce(
      (total, payment) => total + payment.amount,
      0
    );
    const balanceAmount = purchaseTotal - paymentTotal;
    const lastPurchaseDate = purchases[0]?.date || null;

    res.status(200).json({
      customer: {
        ...customer.toObject(),
        balanceAmount,
        lastPurchaseDate,
        totalPurchaseAmount: purchaseTotal,
      },
      payments,
      purchases,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ADD Customer
exports.addCustomer = async (req, res) => {
  try {
    const customer = await Customer.create(req.body);

    res.status(201).json({
      message: "Customer added successfully",
      customer,
    });
  } catch (err) {
    const code =
      err?.code ||
      err?.errorResponse?.code ||
      err?.writeError?.code;
    if (code === 11000) {
      return res.status(400).json({
        message: "Mobile number already exists",
      });
    }
    res.status(400).json({
      message: err.message,
    });
  }
};

// UPDATE Customer
exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json({
      message: "Customer updated successfully",
      customer,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

// DELETE (Soft Delete)
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      {
        status: "inactive",
      },
      {
        new: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json({
      message: "Customer deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

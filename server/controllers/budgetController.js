const Budget = require("../models/Budget");

// 1. Get budget for a particular month
const getBudget = async (req, res) => {
  try {
    const { month } = req.params;

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      return res.status(400).json({
        message: "Invalid month format. Use YYYY-MM",
      });
    }

    const budget = await Budget.findOne({ month });

    res.status(200).json({ budget });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Create or update monthly budget
const saveBudget = async (req, res) => {
  try {
    const { month } = req.params;
    const { amount } = req.body;

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      return res.status(400).json({
        message: "Invalid month format. Use YYYY-MM",
      });
    }

    if (
      amount === undefined ||
      amount === null ||
      amount === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        message: "Budget amount must be greater than zero",
      });
    }

    const budget = await Budget.findOneAndUpdate(
      { month },
      { month, amount: Number(amount) },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      message: "Monthly budget saved successfully",
      budget,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBudget, saveBudget };
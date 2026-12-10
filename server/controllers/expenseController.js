
const Expense = require("../models/Expense");

// 1. Add a new expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    // Validate required fields
    if (!title || !amount || !category || !date) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      return res.status(400).json({
        message: "Amount must be greater than zero",
      });
    }

    // Save expense in MongoDB
    const expense = await Expense.create({
      title,
      amount: Number(amount),
      category,
      date,
      description,
    });

    res.status(201).json({
      message: "Expense added successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// 2. Get all expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// 3. Update an existing expense
const updateExpense = async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense updated successfully",
      expense: updatedExpense,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// 4. Delete an expense
const deleteExpense = async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(
      req.params.id
    );

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Export all controller functions
module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};

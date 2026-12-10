
const express = require("express");

const router = express.Router();

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

// Add expense
router.post("/", addExpense);

// Get all expenses
router.get("/", getExpenses);

// Update expense by ID
router.put("/:id", updateExpense);

// Delete expense by ID
router.delete("/:id", deleteExpense);

module.exports = router;

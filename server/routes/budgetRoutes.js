const express = require("express");
const router = express.Router();

const {
  getBudget,
  saveBudget,
} = require("../controllers/budgetController");

// Get monthly budget
router.get("/:month", getBudget);

// Create or update monthly budget
router.put("/:month", saveBudget);

module.exports = router;

import { useState, useEffect } from "react";

import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import ExpenseFilters from "../components/ExpenseFilters.jsx";
import BudgetCard from "../components/BudgetCard.jsx";

import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getBudget,
  saveBudget,
} from "../services/expenseService.js";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [budget, setBudget] = useState(0);
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const currentMonth =
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

  // Load expenses and current month's budget
  useEffect(() => {
    async function loadDashboard() {
      try {
        const expenseData = await getExpenses();
        setExpenses(expenseData);

        const budgetData = await getBudget(currentMonth);
        setBudget(budgetData.budget?.amount || 0);
      } catch (error) {
        alert("Unable to load dashboard: " + error.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [currentMonth]);

  // Add expense
  async function handleAddExpense(newExpense) {
    try {
      const response = await createExpense(newExpense);

      setExpenses((previousExpenses) => [
        ...previousExpenses,
        response.expense,
      ]);
    } catch (error) {
      alert("Unable to add expense: " + error.message);
    }
  }

  // Delete expense
  async function handleDeleteExpense(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      await deleteExpense(id);

      setExpenses((previousExpenses) =>
        previousExpenses.filter((expense) => expense._id !== id)
      );
    } catch (error) {
      alert("Unable to delete expense: " + error.message);
    }
  }

  // Select expense for editing
  function handleEditExpense(expense) {
    setEditingExpense(expense);
  }

  // Update expense
  async function handleUpdateExpense(updatedExpense) {
    try {
      const { title, amount, category, date, description } = updatedExpense;

      const response = await updateExpense(updatedExpense._id, {
        title,
        amount,
        category,
        date,
        description,
      });

      setExpenses((previousExpenses) =>
        previousExpenses.map((expense) =>
          expense._id === updatedExpense._id
            ? response.expense
            : expense
        )
      );

      setEditingExpense(null);
    } catch (error) {
      alert("Unable to update expense: " + error.message);
    }
  }

  // Cancel editing
  function handleCancelEdit() {
    setEditingExpense(null);
  }

  // Save monthly budget
  async function handleSaveBudget(newBudget) {
    try {
      const response = await saveBudget(currentMonth, newBudget);
      setBudget(response.budget.amount);
      alert("Monthly budget saved successfully!");
    } catch (error) {
      alert("Unable to save budget: " + error.message);
    }
  }

  // Validate From Date
  function handleStartDateChange(value) {
    if (endDate && value > endDate) {
      alert("From Date cannot be after To Date.");
      return;
    }

    setStartDate(value);
  }

  // Validate To Date
  function handleEndDateChange(value) {
    if (startDate && value < startDate) {
      alert("To Date cannot be before From Date.");
      return;
    }

    setEndDate(value);
  }

  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Category-wise spending
  const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) + expense.amount;

    return totals;
  }, {});

  // Highest spending category
  const highestCategory = Object.entries(categoryTotals).reduce(
    (highest, current) =>
      current[1] > highest[1] ? current : highest,
    ["None", 0]
  );

  // Sort newest expenses first
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // Search and filter expenses
  const filteredExpenses = sortedExpenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
      .toISOString()
      .slice(0, 10);

    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      expense.category === selectedCategory;

    const matchesStartDate =
      startDate === "" || expenseDate >= startDate;

    const matchesEndDate =
      endDate === "" || expenseDate <= endDate;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  // Current month's spending
  const monthlySpent = expenses
    .filter((expense) => expense.date.startsWith(currentMonth))
    .reduce((total, expense) => total + expense.amount, 0);

  if (loading) {
    return <div className="dashboard"><h2>Loading expenses...</h2></div>;
  }

  return (
    <div className="dashboard">
      <h1>Expense Dashboard</h1>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Expenses</h3>
          <p>₹{totalExpenses.toFixed(2)}</p>
        </div>

        <div className="summary-card">
          <h3>Total Transactions</h3>
          <p>{expenses.length}</p>
        </div>
      </div>

      <div className="category-summary">
        <h2>Category-wise Spending</h2>

        {Object.entries(categoryTotals).length === 0 ? (
          <p>No expenses to summarize.</p>
        ) : (
          <>
            {Object.entries(categoryTotals).map(([category, amount]) => (
              <p key={category}>
                {category}: ₹{amount.toFixed(2)}
              </p>
            ))}

            <h3>
              Highest Spending: {highestCategory[0]} -
              ₹{highestCategory[1].toFixed(2)}
            </h3>
          </>
        )}
      </div>

      <BudgetCard
        budget={budget}
        monthlySpent={monthlySpent}
        onSaveBudget={handleSaveBudget}
      />

      <ExpenseForm
        onAddExpense={handleAddExpense}
        editingExpense={editingExpense}
        onUpdateExpense={handleUpdateExpense}
        onCancelEdit={handleCancelEdit}
      />

      <ExpenseFilters
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        startDate={startDate}
        onStartDateChange={handleStartDateChange}
        endDate={endDate}
        onEndDateChange={handleEndDateChange}
      />

      <ExpenseList
        expenses={filteredExpenses}
        onDeleteExpense={handleDeleteExpense}
        onEditExpense={handleEditExpense}
      />
    </div>
  );
}

export default Dashboard;

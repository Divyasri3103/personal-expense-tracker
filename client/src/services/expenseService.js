const EXPENSE_API = "http://localhost:5000/api/expenses";
const BUDGET_API = "http://localhost:5000/api/budgets";

// Common function to handle API responses
async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Get all expenses
export async function getExpenses() {
  const response = await fetch(EXPENSE_API);
  return handleResponse(response);
}

// Add a new expense
export async function createExpense(expenseData) {
  const response = await fetch(EXPENSE_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expenseData),
  });

  return handleResponse(response);
}

// Update an expense
export async function updateExpense(id, expenseData) {
  const response = await fetch(`${EXPENSE_API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expenseData),
  });

  return handleResponse(response);
}

// Delete an expense
export async function deleteExpense(id) {
  const response = await fetch(`${EXPENSE_API}/${id}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}

// Get monthly budget
export async function getBudget(month) {
  const response = await fetch(`${BUDGET_API}/${month}`);
  return handleResponse(response);
}

// Save monthly budget
export async function saveBudget(month, amount) {
  const response = await fetch(`${BUDGET_API}/${month}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });

  return handleResponse(response);
}

import { useState, useEffect } from "react";

function ExpenseForm({ onAddExpense, editingExpense, onUpdateExpense, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(String(editingExpense.amount));
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setDescription(editingExpense.description || "");
    }
  }, [editingExpense]);

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !title.trim() ||
      !amount ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !category ||
      !date
    ) {
      alert("Please enter valid expense details.");
      return;
    }
    const today = new Date().toLocaleDateString("en-CA");

if (date > today) {
  alert("Future dates are not allowed.");
  return;
}

    const expenseData = {
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      description
    };

    if (editingExpense) {
      onUpdateExpense({
        ...editingExpense,
        ...expenseData
      });
    } else {
      onAddExpense({
        ...expenseData,
        id: Date.now()
      });
    }

    clearForm();
  }

  function clearForm() {
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
    setDescription("");
  }

  function handleCancel() {
    clearForm();
    onCancelEdit();
  }

  return (
    <div className="expense-form">
      <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Expense Title</label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter expense title"
          />
        </div>

        <div>
          <label>Amount</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
          />
        </div>

        <div>
          <label>Category</label>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div>
          <label>Date</label>
          <input
            type="date"
            value={date}
              max={new Date().toLocaleDateString("en-CA")}

            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter description (optional)"
          />
        </div>

        <button type="submit">
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>

        {editingExpense && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ExpenseForm;

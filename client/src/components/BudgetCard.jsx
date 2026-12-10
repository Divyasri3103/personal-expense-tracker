
import { useState } from "react";

function BudgetCard({ budget, monthlySpent, onSaveBudget }) {
  const [budgetInput, setBudgetInput] = useState("");

  const remaining = budget - monthlySpent;

  function handleSubmit(event) {
    event.preventDefault();

    const amount = Number(budgetInput);

    if (amount <= 0 || !Number.isFinite(amount)) {
      alert("Please enter a valid budget amount.");
      return;
    }

    onSaveBudget(amount);
    setBudgetInput("");
  }

  return (
    <div className="budget-card">
      <h2>Monthly Budget</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter monthly budget"
          value={budgetInput}
          onChange={(event) => setBudgetInput(event.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <button type="submit">Set Budget</button>
      </form>

      {budget > 0 && (
        <>
          <p>Budget: ₹{budget.toFixed(2)}</p>
          <p>Spent This Month: ₹{monthlySpent.toFixed(2)}</p>
          <p>Remaining: ₹{remaining.toFixed(2)}</p>

          {remaining < 0 && (
            <h3 style={{ color: "red" }}>
              Warning! You exceeded your monthly budget.
            </h3>
          )}
        </>
      )}
    </div>
  );
}

export default BudgetCard;

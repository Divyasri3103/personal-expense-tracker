
import ExpenseItem from "./ExpenseItem.jsx";

function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {
  return (
    <div className="expense-list">
      <h2>Recent Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense._id}
                expense={expense}
                onDeleteExpense={onDeleteExpense}
                onEditExpense={onEditExpense}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;

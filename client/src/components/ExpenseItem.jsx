
function ExpenseItem({ expense, onDeleteExpense, onEditExpense }) {
  return (
    <tr>
      <td>{expense.title}</td>

      <td>₹{Number(expense.amount).toFixed(2)}</td>

      <td>{expense.category}</td>

      <td>{String(expense.date).slice(0, 10)}</td>

      <td>
        <button onClick={() => onEditExpense(expense)}>
          Edit
        </button>

        <button onClick={() => onDeleteExpense(expense._id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseItem;
  
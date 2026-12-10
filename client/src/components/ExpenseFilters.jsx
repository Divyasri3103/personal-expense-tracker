
function ExpenseFilters({
  searchText,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange
}) {
  return (
    <div className="expense-filters">
      <h2>Search and Filter Expenses</h2>

      <input
        type="text"
        placeholder="Search by expense title..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Others">Others</option>
      </select>

      <label>From Date:</label>
      <input
        type="date"
        value={startDate}
        max={new Date().toLocaleDateString("en-CA")}
        onChange={(event) => onStartDateChange(event.target.value)}
      />

      <label>To Date:</label>
      <input
        type="date"
        value={endDate}
        max={new Date().toLocaleDateString("en-CA")}
        onChange={(event) => onEndDateChange(event.target.value)}
      />
    </div>
  );
}

export default ExpenseFilters;

# Testing Documentation

## Personal Expense Tracker – Test Results

The following test scenarios were performed to verify the application's functionality.

| No. | Test Scenario | Input / Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| 1 | Add Expense | Add an expense with a valid title, amount, category, and date. | Expense should be saved and displayed. | Expense was added successfully. | PASS |
| 2 | Amount Validation | Enter 0 or a negative amount. | Application should reject invalid amounts. | Invalid amounts were rejected. | PASS |
| 3 | Title Validation | Submit an empty or whitespace-only title. | Application should show a validation error. | Invalid titles were rejected. | PASS |
| 4 | Edit Expense | Change an existing expense amount from ₹250 to ₹300. | Expense should update without creating a duplicate. | Expense updated successfully without duplication. | PASS |
| 5 | Delete Expense | Delete an existing expense. | Expense should be removed and summary should update. | Expense deleted and summary updated. | PASS |
| 6 | Search and Filters | Search by title and apply category and date filters. | Only matching expenses should be displayed. | Search and filters worked correctly. | PASS |
| 7 | Budget Management | Set a monthly budget and refresh the application. | Budget should remain saved. | Budget persisted after refresh. | PASS |
| 8 | Overspending | Add expenses exceeding the monthly budget. | Remaining balance should become negative and a warning should appear. | Negative balance and warning displayed correctly. | PASS |
| 9 | Data Persistence | Refresh the application after adding expenses. | Previously saved expenses should remain available. | Expenses remained saved after refresh. | PASS |
| 10 | Responsive Design | Open the application in mobile device view. | Layout should adjust to smaller screens. | Responsive layout worked correctly. | PASS |

## Conclusion

All the above test scenarios passed during manual testing. The application successfully supports expense management, validation, filtering, monthly budget tracking, and data persistence.
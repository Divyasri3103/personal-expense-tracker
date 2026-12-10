# Personal Expense Tracker

## 1. Project Overview

Personal Expense Tracker is a MERN stack web application designed to help college students record daily expenses, categorize their spending, and manage a monthly budget.

The application provides an easy-to-use dashboard to understand spending patterns and monitor remaining budget.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Node.js | Running the backend JavaScript environment |
| Express.js | Creating REST APIs |
| MongoDB | Storing expense and budget information |
| Mongoose | Managing MongoDB data and schemas |
| HTML, CSS, JavaScript | Frontend structure, styling and logic |
| Vite | Frontend development server |

**Why I chose the MERN stack:**

I chose the MERN stack because it allows me to use JavaScript for both frontend and backend development. React helps create reusable UI components, Express and Node.js handle backend requests, and MongoDB provides persistent data storage.

## 3. Features Implemented

### Expense Management
- Add new expenses.
- View all recorded expenses.
- Edit existing expenses.
- Delete expenses with confirmation.
- Display expenses with the most recent date first.
- Store an optional expense description.

### Expense Categories
- Food
- Travel
- Shopping
- Bills
- Entertainment
- Others

### Expense Summary
- Display total spending.
- Display total number of transactions.
- Show category-wise spending.
- Identify the highest spending category.

### Search and Filters
- Search expenses by title.
- Filter by category.
- Filter by date range.

### Monthly Budget
- Set and update a monthly budget.
- Display monthly spending.
- Calculate the remaining budget.
- Display an overspending warning when spending exceeds the budget.

### Validation
- Expense title is required and cannot contain only spaces.
- Expense amount must be greater than zero.
- Expense date is required and must be valid.
- Invalid date ranges are rejected.
- Decimal amounts are supported.

## 4. Project Structure

```text
Personal-Expense-Tracker/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── README.md
└── TESTING.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB running locally

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Personal-Expense-Tracker
```

### Step 2: Install and start the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/personal_expense_tracker
```

Start the backend:

```bash
npm run dev
```

The backend runs on port 5000.

### Step 3: Install and start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | Retrieve all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |
| GET | /api/budgets/:month | Retrieve monthly budget |
| PUT | /api/budgets/:month | Create or update monthly budget |

## 7. Assumptions and Business Decisions

1. The application is designed for a single user and does not require login or authentication.
2. Expenses are stored independently. Two expenses with the same title, amount and date are allowed because they may represent legitimate separate transactions.
3. Editing an expense updates the existing record rather than creating a new one.
4. The monthly budget is maintained separately for each calendar month.
5. If the user reduces the budget below the amount already spent, the remaining budget becomes negative and an overspending warning is displayed.
6. Exceeding the budget does not prevent the user from recording another expense. The application displays a warning instead.
7. The application uses Indian Rupees (₹) for displaying monetary values.

## 8. Independent Thinking Questions

### 1. What assumptions did you make while developing the application?

I assumed that the application would be used by a single college student. Users can record multiple expenses in the same category and date. Each month has a separate budget, and expenses should remain saved even after restarting the application.

### 2. How would you handle a user entering the same expense twice?

I would allow similar expenses because a user may legitimately purchase the same item more than once. To avoid accidental duplicate records while editing, I update the existing expense using its unique MongoDB ID.

### 3. What should happen when the monthly budget is reduced below the amount already spent?

The application should calculate the remaining budget again. If the spending is higher than the new budget, the remaining amount should become negative and an overspending warning should be displayed.

### 4. What would you improve if you had another two days?

I would add visual charts for category-wise spending, CSV export functionality, user authentication and automated tests to improve the application's functionality and maintainability.

### 5. What was the most challenging part of the assignment, and how did you resolve it?

The most challenging part was integrating the React frontend with the Express backend and MongoDB. I faced issues while connecting API responses to the frontend and handling MongoDB document IDs during edit and delete operations. I debugged the API integration, corrected the ID handling and tested the CRUD operations to make sure the data was updated correctly.

## 9. Known Limitations

- The current version is designed for a single user and does not include authentication.
- Automated unit and integration tests have not been implemented.
- Charts and CSV export are not included in the current version.

## 10. AI Tool Usage

I used ChatGPT as an AI-assisted learning and development tool to understand implementation steps, troubleshoot errors, review code and prepare test scenarios and documentation.

I reviewed the suggested code, implemented the changes in my project, ran the application and tested the main features myself. I also verified the assignment's business scenarios before submission.

## 11. Author

Developed as a Personal Expense Tracker technical assessment using the MERN stack.
 
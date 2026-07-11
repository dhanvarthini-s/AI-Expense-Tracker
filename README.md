# 💰 AI Expense Tracker

An AI-powered Expense Tracker built using the MERN Stack that helps users manage their income and expenses, visualize spending patterns, and receive personalized financial insights using Google's Gemini AI.

---

## 🌐 Live Demo

**Frontend:** https://gilded-mooncake-c8c41e.netlify.app/

**Backend API:** https://ai-expense-tracker-backend-td79.onrender.com

---

## 📌 Overview

AI Expense Tracker is a full-stack personal finance management application that allows users to:

- Track income and expenses
- View financial analytics
- Visualize spending with charts
- Download transaction history as CSV
- Receive AI-generated financial recommendations

The project combines modern web development with Generative AI to provide a smarter budgeting experience.

---

# ✨ Features

### 🔐 User Authentication

- User Registration
- Secure Login
- Password Encryption
- User-specific transactions

---

### 💵 Income Management

- Add Income
- Delete Income
- View Income History

---

### 💸 Expense Management

- Add Expense
- Delete Expense
- Categorize Expenses
- View Expense History

---

### 📊 Dashboard Analytics

- Total Income
- Total Expenses
- Current Balance
- Budget Tracking
- Remaining Budget
- Average Income
- Average Expense
- Highest Spending Category
- Recent Transactions

---

### 📈 Interactive Charts

- Income vs Expense Chart
- Expense Category Pie Chart

---

### 🤖 AI Financial Insights (Gemini)

Generate personalized financial advice based on your transactions.

The AI provides:

- 💰 Total Income
- 💸 Total Expenses
- 💵 Savings
- 📊 Highest Spending Category
- ⭐ Budget Score
- 📌 Personalized Financial Suggestions

---

### 📥 Export Transactions

Download all transactions as a CSV file for future reference.

---

# 🛠 Tech Stack

## Frontend

- React.js
- Styled Components
- Axios
- Context API

## Backend

- Node.js
- Express.js

## Database

- MongoDB Atlas
- Mongoose

## AI

- Google Gemini API (Gemini-2.5-Flash)

---

## 🚀 Deployment

- Frontend: Netlify
- Backend: Render
- Database: MongoDB Atlas

---

# 📂 Project Structure

```
AI-Expense-Tracker
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── db
│   ├── app.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── Components
│   │   ├── Pages
│   │   ├── context
│   │   ├── styles
│   │   └── utils
│   └── package.json
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/dhanvarthini-s/AI-Expense-Tracker.git
```

Go into the project folder.

```bash
cd AI-Expense-Tracker
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file.

Example:

```env
PORT=5000

MONGO_URL=YOUR_MONGODB_CONNECTION_STRING

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start backend.

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

Backend runs at:

```
https://ai-expense-tracker-backend-td79.onrender.com
```

---

# 📸 Screenshots

### SignIn Page

![SignIn](screenshots/signin.png)


---
### SignUp Page

![SignUp](screenshots/signup.png)


---

### Dashboard

![Dashboard](screenshots/dashboard1.png)


---

### Income Analytics

![Income Analytics](screenshots/income.png)


---

### Expense Analytics

![Espense Analytics](screenshots/expense.png)


---

### AI Financial Insights

![AI Insights](screenshots/dashboard2.png)


---

### Transactions
![Transactions](screenshots/transactions.png)

# 🚀 Future Improvements

- Monthly Budget Goals
- Recurring Transactions
- Email Notifications
- Dark Mode
- Mobile Responsive UI
- Multiple Currency Support
- PDF Report Generation
- Voice Expense Entry

---

# 💡 Learning Outcomes

This project helped me gain hands-on experience with:

- MERN Stack Development
- REST APIs
- MongoDB CRUD Operations
- Authentication
- React Context API
- Full Stack Deployment using Render and Netlify
- State Management
- Data Visualization
- CSV Export
- Google Gemini AI Integration
- Git & GitHub

---

# 👩‍💻 Author

**Dhanvarthini S**

GitHub:
https://github.com/dhanvarthini-s

LinkedIn: www.linkedin.com/in/dhanvarthini-sivakumar-715053312

---

## ⭐ If you found this project useful, please consider giving it a star!
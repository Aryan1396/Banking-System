<div align="center">

# 🏦 Banking System

### A Secure Full-Stack Banking Management Application

Manage bank accounts, perform secure transactions, and maintain complete transaction history through a modern web application.

Built with **React.js, Node.js, Express.js, MongoDB, JWT Authentication, and REST APIs.**

![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Express](https://img.shields.io/badge/Express.js-API-black)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

# 📖 Overview

The Banking System is a full-stack web application that simulates real-world banking operations. It provides secure account management, money transfers, deposits, withdrawals, and transaction tracking while maintaining data integrity and secure authentication.

The project is designed to demonstrate backend architecture, REST API development, authentication, database design, and financial transaction handling.

---

# ✨ Features

## 👤 User Authentication

- User Registration
- Secure Login
- JWT Authentication
- Password Hashing
- Protected Routes

---

## 🏦 Account Management

- Create Bank Account
- View Account Details
- Account Balance
- Account Information

---

## 💰 Banking Operations

- Deposit Money
- Withdraw Money
- Transfer Funds
- Balance Validation
- Transaction History

---

## 🔒 Security

- JWT Authentication
- Password Encryption
- Input Validation
- Protected APIs
- Secure Database Operations

---

## 📊 Dashboard

- Account Summary
- Current Balance
- Recent Transactions
- Banking Statistics

---

# 🚀 Tech Stack

## Frontend

- React.js
- React Router
- Axios
- CSS / Tailwind CSS

## Backend

- Node.js
- Express.js
- REST APIs

## Database

- MongoDB
- Mongoose

## Authentication

- JWT
- bcrypt

---

# 📂 Project Structure

```
Banking-System/

├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
│
└── README.md
```

---

# 🔄 Application Workflow

```
User Registration
        │
        ▼
Secure Login
        │
        ▼
Dashboard
        │
        ├───────────────┐
        │               │
        ▼               ▼
 Deposit Money     Withdraw Money
        │               │
        └───────┬───────┘
                ▼
        Update Balance
                │
                ▼
     Save Transaction History
                │
                ▼
      Display Updated Dashboard
```

---

# 💳 Banking Operations

### Deposit

- Validate amount
- Update account balance
- Store transaction
- Return updated balance

---

### Withdraw

- Validate available balance
- Prevent negative balance
- Update account
- Save transaction history

---

### Transfer Money

- Verify sender
- Verify receiver
- Validate balance
- Debit sender
- Credit receiver
- Save both transactions
- Return success response

---

# 📡 REST API

## Authentication

```
POST /api/auth/register
POST /api/auth/login
```

---

## User

```
GET /api/user/profile
PUT /api/user/profile
```

---

## Account

```
GET /api/account
POST /api/account/create
```

---

## Transactions

```
POST /api/deposit
POST /api/withdraw
POST /api/transfer
GET /api/transactions
```

---

# 🗄️ Database Schema

## User

```
Name
Email
Password
CreatedAt
```

---

## Bank Account

```
Account Number
UserId
Balance
Account Type
Status
```

---

## Transaction

```
TransactionId
Sender
Receiver
Amount
Type
Status
Timestamp
```

---

# 🔐 Security Features

- JWT Authentication
- Password Hashing using bcrypt
- Input Validation
- Secure API Routes
- Error Handling
- Protected Resources

---

# ⚡ Future Enhancements

- OTP Verification
- Email Notifications
- Bank Statement PDF
- Loan Management
- Fixed Deposits
- UPI Integration
- Admin Dashboard
- Role-Based Access Control
- Two-Factor Authentication (2FA)
- Account Freeze / Unfreeze
- Analytics Dashboard

---

# 💻 Installation

## Clone Repository

```bash
git clone https://github.com/Aryan1396/Banking-System.git
```

```bash
cd Banking-System
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd server
npm install
```

---

## Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173
```

---

## Run Backend

```bash
npm run dev
```

---

## Run Frontend

```bash
npm run dev
```

---

# 🎯 Learning Outcomes

Through this project, I strengthened my understanding of:

- Full-Stack MERN Development
- REST API Design
- Authentication & Authorization
- MongoDB Data Modeling
- Backend Architecture
- Transaction Management
- Secure Financial Operations
- CRUD Operations
- Error Handling
- API Integration

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# ⭐ Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub.

It motivates me to continue building and sharing more projects.

---

<div align="center">

### 👨‍💻 Developed by Aryan Patel

**Full Stack MERN Developer**

</div>

# 🍽️ Smart Canteen — Online Food Ordering System

A full-stack web application for managing online food orders in a college canteen.

## Features
- 🔐 ID Card based login with Department & College Type
- 🍱 Food menu with categories (Snacks, Drinks, Meals)
- 🛒 Cart with quantity controls
- 💳 Online payment only (UPI / QR Code / GPay / PhonePe / Paytm)
- 📦 Order tracking with live status updates
- 🖨️ Admin dashboard with order management + analytics
- 🌙 Dark mode support

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB (In-Memory for dev) |

## How to Run

### Backend
```bash
cd backend
npm install
node server.js
# Runs on http://localhost:5001
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

## Login
| Role | ID Card Number |
|------|---------------|
| Student | Any ID (e.g. STU24001) |
| Admin | `admin` |

## Project Structure
```
smart-canteen/
├── backend/
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API routes
│   ├── controllers/   # Business logic
│   ├── uploads/       # Food images
│   └── server.js      # Entry point
└── frontend/
    ├── src/
    │   ├── pages/     # All pages
    │   ├── components/# Reusable components
    │   ├── context/   # React context (Auth, Cart, Theme)
    │   └── utils.js   # Helper functions
    └── index.html
```

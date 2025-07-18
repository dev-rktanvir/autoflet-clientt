# 🚗 AutoFleet - Car Rental System

Welcome to **AutoFleet**, a feature-rich and user-centric car rental platform. This application allows users to list, browse, book, and manage rental cars through a modern, responsive web interface. Built with the MERN stack, AutoFleet showcases real-time car availability, secure authentication, and an intuitive booking experience.

---

## 🌐 Live URL

👉 [Visit Live Site](https://autofleet-4dd27.web.app/)

---

## 🎯 Project Purpose

This project was built to demonstrate full-stack development skills including:

- Frontend development with React and Tailwind CSS
- Backend with Express.js and MongoDB
- JWT-based secure authentication and authorization
- Firebase authentication and Google login
- Real-world features like car listings, bookings, filtering, sorting, and user dashboards

---

## ✨ Key Features

### 🏠 Public Features
- **Home Page** with promotional banner, recent listings, special offers
- **Available Cars Page** with grid/list layout, filters, sorting, and search
- **Car Details Page** showing detailed information and booking options

### 🔐 Authentication
- Login/Register with Email & Password via Firebase
- Google OAuth integration
- JWT-based protected APIs
- HTTP-only cookies for secure session handling

### 🧑‍💼 Private Routes (Authenticated Users)
- **Add Car Page** to list new rental cars
- **My Cars Page** to manage user’s own cars (Update/Delete)
- **My Bookings Page** to view or cancel user bookings
- Modal-based interactions with toasts and confirmations
- Bookings tracked using MongoDB’s `$inc` operator

### 📊 Optional Enhancements
- **Data Visualization** with `recharts` for rental price analytics
- **Layout Toggle** between grid and list views
- **Sorting & Filtering**: price, date added, availability, and location
- **Responsive Design** for mobile, tablet, and desktop
- **404 Error Page** with animated GIF and return button

---

## 🧩 NPM Packages Used

### 💻 Client-Side
- `react`
- `react-router-dom`
- `axios`
- `firebase`
- `react-hook-form`
- `react-hot-toast`
- `sweetalert2`
- `recharts` (for chart visualization)
- `jwt-decode`
- `classnames`
- `tailwindcss`
- `daisyui`
- `@tanstack/react-query` (if used for mutation/query handling)

### 🌐 Server-Side
- `express`
- `cors`
- `dotenv`
- `mongoose`
- `jsonwebtoken`
- `cookie-parser`
- `bcryptjs` (optional for extra hashing security)
- `helmet` (for basic security)
- `morgan` (for logging requests)

---

## 🛡️ Security Practices

- All private routes are secured via JWT middleware
- JWT token stored in HTTP-only cookie for XSS protection
- Firebase credentials and MongoDB URI stored in `.env` files
- Role-based UI rendering (login/logout/add car options)
- Confirmation modals before deleting critical data

---

## 📱 Responsiveness

- Fully responsive layout using **Tailwind CSS**
- Optimized for mobile, tablet, and desktop views
- Accessible UI with proper color contrast and button focus styles

---

Developer: Rk Tanvir

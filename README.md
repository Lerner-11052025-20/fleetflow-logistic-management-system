# TransitOPS-logistic-management-system
<div align="center">

# 🚚 TransitOPS
### Smart Logistics & Fleet Management System

A modern web-based Fleet Management Platform built to digitize transportation operations by managing vehicles, drivers, dispatch, maintenance, fuel expenses, and operational analytics in one centralized system.

![Status](https://img.shields.io/badge/Status-Completed-success)
![Hackathon](https://img.shields.io/badge/Odoo-Hackathon-purple)
![License](https://img.shields.io/badge/License-MIT-blue)
![MERN](https://img.shields.io/badge/Stack-MERN-green)

</div>

---

# 📖 Overview

FleetFlow is an intelligent logistics management platform developed during the **Odoo Hackathon**.

The system replaces manual spreadsheets and logbooks by providing a centralized platform for managing:

- Fleet Operations
- Vehicle Registry
- Driver Management
- Trip Dispatch
- Maintenance
- Fuel & Expense Tracking
- Analytics Dashboard

The platform ensures business rule validation while improving operational visibility and fleet efficiency.

---

# ✨ Key Features

## 🔐 Authentication

- Secure Login
- JWT Authentication
- Role Based Access Control (RBAC)
- Protected Routes

---

## 🚛 Vehicle Management

- Register Vehicles
- Update Vehicle Details
- Vehicle Status Tracking
- Vehicle Capacity Management
- Odometer Tracking
- Acquisition Cost
- Vehicle Availability

---

## 👨‍✈️ Driver Management

- Driver Registration
- License Validation
- License Expiry Tracking
- Driver Status
- Safety Score
- Contact Information

---

## 🚚 Trip Management

- Create Trips
- Assign Vehicle
- Assign Driver
- Source & Destination
- Cargo Weight Validation
- Planned Distance
- Trip Lifecycle

```
Draft
   ↓
Dispatched
   ↓
Completed
   ↓
Cancelled
```

---

## 🔧 Maintenance Module

- Maintenance Records
- Oil Change
- Service Logs
- Automatic Vehicle Status Update
- Vehicle Availability Control

---

## ⛽ Fuel & Expense Management

- Fuel Logs
- Fuel Cost
- Maintenance Cost
- Toll Expenses
- Vehicle Operational Cost

---

## 📊 Dashboard

Real-time KPIs including

- Active Vehicles
- Available Vehicles
- Vehicles in Maintenance
- Active Trips
- Pending Trips
- Drivers On Duty
- Fleet Utilization

---

## 📈 Reports & Analytics

- Fleet Utilization
- Fuel Efficiency
- Vehicle ROI
- Operational Cost
- Expense Analysis
- CSV Export

---

# 🏗️ System Modules

```
Authentication
      │
      ▼
 Dashboard
      │
 ┌────┼──────────┐
 │    │          │
 ▼    ▼          ▼
Vehicle Driver  Trips
   │      │        │
   └──┬───┘        │
      ▼            ▼
 Maintenance    Fuel Logs
      │            │
      └──────┬─────┘
             ▼
       Reports & Analytics
```

---

# 🧠 Business Rules

✔ Vehicle Registration Number must be unique

✔ Retired vehicles cannot be dispatched

✔ Vehicles under maintenance cannot be assigned

✔ Drivers with expired licenses cannot drive

✔ Suspended drivers cannot be assigned

✔ Vehicle capacity cannot be exceeded

✔ Driver already on trip cannot receive another assignment

✔ Dispatch automatically changes

```
Vehicle
Available
      ↓
On Trip
```

and

```
Driver
Available
      ↓
On Trip
```

Completion restores both back to **Available**.

---

# 🗄 Database Entities

- Users
- Roles
- Vehicles
- Drivers
- Trips
- Maintenance Logs
- Fuel Logs
- Expenses

---

# 💻 Tech Stack

## Frontend

- React.js
- HTML5
- CSS3
- JavaScript
- Bootstrap / Tailwind CSS

## Backend

- Node.js
- Express.js
- REST APIs

## Database

- MongoDB

## Authentication

- JWT
- RBAC

---

# 📂 Project Structure

```
FleetFlow
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Lerner-11052025-20/fleetflow-logistic-management-system.git
```

---

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🌐 Environment Variables

Backend

```env
PORT=

MONGODB_URI=

JWT_SECRET=
```

---

# 📊 Workflow

```
Vehicle Registration
        │
        ▼
Driver Registration
        │
        ▼
Create Trip
        │
        ▼
Business Validation
        │
        ▼
Dispatch
        │
        ▼
Vehicle → On Trip
Driver → On Trip
        │
        ▼
Complete Trip
        │
        ▼
Vehicle → Available
Driver → Available
        │
        ▼
Maintenance
        │
        ▼
Vehicle → In Shop
```

---

# 🎯 Mandatory Features

- Authentication
- RBAC
- Dashboard
- Vehicle CRUD
- Driver CRUD
- Trip Management
- Maintenance Workflow
- Fuel Management
- Expense Tracking
- Analytics

---

# ⭐ Bonus Features

- Charts & Visual Analytics
- PDF Export
- License Expiry Reminder
- Vehicle Documents
- Search & Filters
- Dark Mode

---

# 👥 Team

| Name | Role |
|------|------|
| Deep Sorathiya | Full Stack Developer |
| Team Member | Frontend / Backend |
| Team Member | Database & Testing |

---

# 🏆 Hackathon

Developed as part of the **Odoo Hackathon** challenge to build a Smart Transport Operations Platform within a limited development time.

---

# 📜 License

This project is developed for educational and hackathon purposes.

---

<div align="center">

### ⭐ If you like this project, consider giving it a Star!

Made with ❤️ using MERN Stack

</div>

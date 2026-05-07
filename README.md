
# CRM Application - Backend API

This is the backend API for the Simple CRM Application. It provides a robust RESTful API using Node.js, Express, and MongoDB to manage authentication, leads, internal notes, and dashboard analytics.

## 🚀 Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **ODM:** Mongoose
* **Authentication:** JSON Web Tokens (JWT) & bcryptjs

## ✨ Features Implemented

* **Authentication:** Secure login with email and hashed passwords using JWT.
* **Lead Management (CRUD):** Create, Read, Update, and Delete sales leads.
* **Search & Filtering:** Fetch leads with search capabilities (by name, company, email) and filtering by status.
* **Internal Notes:** Add and view notes specific to each lead.
* **Dashboard Analytics:** Aggregation pipeline to calculate total leads, new leads, won deals, and total estimated revenue.
* **Database Seeding:** Automated script to populate initial test data (Admin user and sample leads).

## 📋 Prerequisites

Before running this project, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas URI)

## 🛠️ Setup Instructions

**1. Clone the repository and navigate to the backend directory:**
*(If this is part of a monorepo, navigate to the `crm-backend` folder)*

**2. Install dependencies:**
```bash
npm install
```

**3. Configure Environment Variables:**
*Create a `.env` file in the root directory and add the following variables:*
```bash 
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_here
```

**4. Database Setup & Seeding (Important!):**
*To make testing easier, a seeder script is included. This will clear the database and inject an Admin user and 3 sample leads. Run the following command:*
```bash 
npm run data:import
```

## Test Login Credentials (Created via Seeder):

 - **Email:** `admin@example.com`
 - **Password:** `password123`

(Note: To destroy all data and reset, you can run `npm run data:destroy`)

## Running the Server
Development Mode (with Nodemon):
```bash
npm run dev
```

## Production Mode:
```bash
npm start
```

The server will start running on `http://localhost:5000`.

## 📡 API Endpoints Overview

 - **Auth:** * `POST /api/auth/login` - Authenticate user & get token
 - **Leads:** * `GET /api/leads` - Get all leads (Supports `?keyword=`, `?status=`)
	 - `POST /api/leads` - Create a lead
	 - `GET /api/leads/:id` - Get a specific lead
	 - `PUT /api/leads/:id` - Update a lead
	 - `DELETE /api/leads/:id` - Delete a lead
 - **Notes:** * `POST /api/notes` - Add a note to a lead
	 - `GET /api/notes/:leadId` - Get all notes for a specific lead
 - **Dashboard:** * `GET /api/dashboard` - Get analytics and aggregated data

## ⚠️ Known Limitations

 - Currently, role-based access control (RBAC) is not implemented; any logged-in user has full access to CRUD operations.
    
- Pagination is not yet implemented on the leads endpoint.

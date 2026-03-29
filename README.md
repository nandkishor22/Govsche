# GovSchemes - Project Setup Guide

This guide describes how to install and setup the **GovSchemes** project on a new laptop from scratch.

## 1. Environment Requirements
Ensure you have the following software installed on your machine:

- **VS Code**: [Download here](https://code.visualstudio.com/)
- **Git**: [Download here](https://git-scm.com/)
- **Node.js (v18 or higher)**: [Download here](https://nodejs.org/)
- **MongoDB Community Server**: [Download here](https://www.mongodb.com/try/download/community)
- **MongoDB Compass (GUI)**: [Download here](https://www.mongodb.com/try/download/compass) (Highly recommended for viewing data)

---

## 2. Setting Up MongoDB
1. **Install MongoDB**: Follow the installation wizard.
2. **Start MongoDB Service**: Ensure that the MongoDB service is running (usually starts automatically on Windows).
3. **Database Name**: The project uses a database named `gov_schemes`. You don't need to create it manually; it will be created automatically when you seed the data.

---

## 3. Clone and Install Dependencies

1. **Clone the Repository**:
   Open a terminal and run:
   ```bash
   git clone <repository-url>
   cd "Gov Sche"
   ```

2. **Install Server Dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies**:
   ```bash
   cd ../client
   npm install
   ```

---

## 4. Environment Variables Configuration

In the `server` directory, ensure you have a `.env` file. If it doesn't exist, create one:

**Location: `/server/.env`**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gov_schemes
JWT_SECRET=your_jwt_secret_here
```

### **How to get/generate a JWT Secret Key?**
The `JWT_SECRET` can be any random character string (e.g., `my_secret_key_123`). However, for a secure, randomly generated 256-bit key, you can run the following command in your terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy the output and paste it into your `.env` file as the value for `JWT_SECRET`.

---

## 5. Seeding the Data

To populate the database with initial schemes and create the default admin account:

1. Open a terminal in the `server` directory.
2. Run the seeder script:
   ```bash
   node seeder.js
   ```
3. You should see a success message: `Schemes Imported into MongoDB!` and `Default Admin created`.

**Default Admin Credentials:**
- **Email:** `admin@gov.com`
- **Password:** `admin123`

---

## 6. Running the Project

You need to run both the Backend (Server) and the Frontend (Client) simultaneously.

### Start the Backend (Server):
```bash
cd server
npm run dev
```
*Server will run on: `http://localhost:5000`*

### Start the Frontend (Client):
```bash
cd client
npm run dev
```
*App will run on: `http://localhost:5173` (or check terminal for Vite URL)*

---

## Troubleshooting
- **MongoDB Connection Error**: Ensure MongoDB service is running in Windows Services or run `mongod` in a separate terminal.
- **Port Conflict**: If port 5000 or 5173 is already in use, you can change them in `.env` or `vite.config.js`.
- **Node Modules Error**: If you face issues, delete the `node_modules` folders in both `client` and `server` and run `npm install` again.

---
*Built with MERN Stack (MongoDB, Express, React, Node.js)*

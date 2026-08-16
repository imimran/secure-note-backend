# Secure Note-Taking API 🔒

A RESTful API built with **Node.js**, **TypeScript**, **Express**, and **MongoDB**. Features JWT authentication, role-based access control (RBAC), encrypted notes, public posts, and aggregation pipelines.

---

## 🛠️ Tech Stack

* **Runtime:** Node.js + TypeScript
* **Framework:** Express.js
* **Database:** MongoDB (Mongoose)
* **Auth & Security:** JWT, bcrypt, CORS

---

## ⚡ Quick Start

### Local Development

1. **Configure Environment (`.env`)**
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.abcde.mongodb.net/secure_notes?retryWrites=true&w=majority
   JWT_SECRET=super_secret_jwt_key
  ```

Run Application

npm install
npm run dev
API runs on http://localhost:5000.

### Docker Setup
docker compose up --build
To run in detached mode: docker compose up -d
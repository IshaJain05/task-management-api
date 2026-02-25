# Task Management REST API 🚀

A secure backend REST API built using Node.js, Express, and MongoDB Atlas.

## 🔥 Features

- User Registration & Login
- JWT Authentication
- Protected Routes
- Task CRUD Operations
- Pagination Support
- Centralized Error Handling
- MongoDB Atlas Integration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- dotenv

---

## 📂 Project Structure

```
src/
 ├── config/
 │    └── db.js
 ├── middleware/
 │    ├── auth.js
 │    └── error.js
 ├── models/
 │    ├── User.js
 │    └── Task.js
 ├── routes/
 │    ├── auth.routes.js
 │    └── task.routes.js
 ├── app.js
 └── server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone <your-repo-link>
cd task-api
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Create .env file

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4️⃣ Run Server

```
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

## 🔐 Authentication Endpoints

### Register
POST `/api/auth/register`

```
{
  "name": "Isha",
  "email": "isha@test.com",
  "password": "123456"
}
```

### Login
POST `/api/auth/login`

Returns JWT token.

---

## 📌 Task Endpoints (Protected)

### Create Task
POST `/api/tasks`

Headers:
```
Authorization: Bearer <token>
```

Body:
```
{
  "title": "Build Backend"
}
```

---

### Get Tasks (Pagination)
GET `/api/tasks?page=1&limit=10`

---

### Update Task
PATCH `/api/tasks/:id`

---

### Delete Task
DELETE `/api/tasks/:id`

---

## 📸 Screenshots

(Add screenshots here)

---

## 📈 Future Improvements

- Role-based access (Admin)
- Input validation (Joi/Zod)
- API documentation (Swagger)
- Deployment (Render/Railway)

---

## 👩‍💻 Author

Isha Jain
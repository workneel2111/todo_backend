# To-Do List Backend API

## Overview

This is the backend server for the To-Do List Application built using:

* Node.js
* Express.js
* MongoDB
* Mongoose

The backend provides REST APIs for managing tasks.

---

## Features

* Create Task
* Get All Tasks
* Update Task
* Delete Task
* MongoDB Database Integration
* Error Handling
* REST API Architecture

---

## Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* dotenv
* cors
* nodemon

---

## Project Structure

```bash
todo_backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── .env
├── package.json
└── server.js
```

---

## Installation

### Clone Repository

```bash
git clone your-backend-github-link
```

### Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## Run Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

---

## API Endpoints

### Get All Tasks

```http
GET /api/tasks
```

### Create Task

```http
POST /api/tasks
```

Body:

```json
{
  "title": "Complete Assignment"
}
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

## Deployment

Backend deployed on Render.

Backend URL:

https://todo-backend-bzkx.onrender.com

---

## Challenges Faced

### MongoDB Connection Issues

Initially faced MongoDB Atlas connection errors due to incorrect connection string formatting.

### CORS Errors

Frontend requests were blocked initially. Solved using Express CORS middleware.

### Deployment Configuration

Render deployment required proper environment variables and start commands.

---

## Author

Neel Patel

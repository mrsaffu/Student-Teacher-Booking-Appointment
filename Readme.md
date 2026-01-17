# Student–Teacher Appointment Booking System (Backend)

## 1. Project Overview

This project is the **backend implementation** of a Student–Teacher Appointment Booking System developed using **Node.js, Express.js, MongoDB, and JWT**.

The application provides a secure, role-based system where:

- Students can register, search teachers, book appointments, and send messages
- Teachers can manage appointments, approve or cancel requests, view messages, and set availability
- Admins can manage teachers and approve student registrations

The backend follows a **modular MVC architecture** with proper authentication and authorization.

---

## 2. Technology Stack

- Node.js
- Express.js
- MongoDB (Local)
- Mongoose ODM
- JSON Web Token (JWT)
- bcryptjs
- Nodemon
- Postman (API testing)

---

## 3. User Roles and Responsibilities

### Admin

- Add teachers with department and subject
- Update or delete teachers
- View pending student registrations
- Approve student registrations

### Teacher

- Login
- View all assigned appointments
- Approve or cancel appointments
- View messages from students
- Set availability (schedule time slots)
- Logout

### Student

- Register (admin approval required)
- Login
- Search teachers
- Book appointments
- Send messages to teachers
- Logout

---

## 4. Project Structure

```

backend/
├── src/
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── appointmentController.js
│ │ ├── availabilityController.js
│ │ ├── messageController.js
│ │ └── userController.js
│ ├── middlewares/
│ │ └── authMiddleware.js
│ ├── models/
│ │ ├── User.js
│ │ ├── Appointment.js
│ │ ├── Message.js
│ │ └── Availability.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ ├── adminRoutes.js
│ │ ├── appointmentRoutes.js
│ │ ├── availabilityRoutes.js
│ │ ├── messageRoutes.js
│ │ └── userRoutes.js
│ └── server.js
├── .env
├── package.json
└── README.md
```

---

---

## 5. Environment Configuration

Create a `.env` file in the backend root directory:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_teacher_db
JWT_SECRET=your_jwt_secret_key
```

---

## 6. API Endpoints

### Authentication

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | Login user    |

### Admin APIs

| Method | Endpoint                       | Description           |
| ------ | ------------------------------ | --------------------- |
| POST   | /api/admin/add-teacher         | Add teacher           |
| PUT    | /api/admin/update-teacher/:id  | Update teacher        |
| DELETE | /api/admin/delete-teacher/:id  | Delete teacher        |
| GET    | /api/admin/pending-students    | View pending students |
| PUT    | /api/admin/approve-student/:id | Approve student       |

### Student APIs

| Method | Endpoint                  | Description               |
| ------ | ------------------------- | ------------------------- |
| GET    | /api/users/teachers       | Search teachers           |
| POST   | /api/appointments         | Book appointment          |
| GET    | /api/appointments/student | View student appointments |
| POST   | /api/messages             | Send message              |

### Teacher APIs

| Method | Endpoint                     | Description         |
| ------ | ---------------------------- | ------------------- |
| GET    | /api/appointments/teacher    | View appointments   |
| PUT    | /api/appointments/:id        | Approve appointment |
| PUT    | /api/appointments/:id/cancel | Cancel appointment  |
| GET    | /api/messages/teacher        | View messages       |
| POST   | /api/availability            | Set availability    |

---

## 7. Authentication and Authorization

- JWT-based authentication
- Role-based authorization using middleware
- Protected routes for Admin, Teacher, and Student
- Students cannot login until approved by Admin

---

## 8. Application Workflow

1. Student registers (status: pending)
2. Admin approves student
3. Student logs in and searches teacher
4. Student books appointment
5. Teacher views and approves/cancels appointment
6. Student and teacher can exchange messages
7. Teacher sets availability

---

## 9. How to Run the Application

### Install Dependencies

```bash
npm install
```

### Start Server

```
npm start
```

### Server Run at

```bash
http://localhost:5000
```

## 10. API Testing Using Postman (Step-by-Step)

All backend APIs are tested using Postman with JWT-based authentication.  
Each protected route requires a valid Bearer token.

### Step 1: Register Admin

**POST** `/api/auth/register`

```json
{
  "name": "Admin",
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin"
}
```

---

### Step 2: Register Student

**POST** `/api/auth/register`

```json
{
  "name": "Student One",
  "email": "student@test.com",
  "password": "123456",
  "role": "student"
}
```

#### Note: Student cannot login until approved by Admin.

---

### Step 3: Admin Login

**POST** `/api/auth/login`

```
{
  "email": "admin@test.com",
  "password": "admin123"
}

```

#### Save the returned JWT token as admin_token as `admin_token`

---

### Step 4: Approve Student

**GET** `/api/admin/pending-students`

**PUT** `/api/admin/approve-student/{studentId}`

Authorization:

```
Bearer admin_token
```

---

### Step 5: Student Login

**POST** `/api/auth/login`

```
{
  "email": "student@test.com",
  "password": "123456"
}
```

#### Save token as student_token.

---

### Step 6: Search Teachers

**GET** `/api/users/teachers`

Authorization:

`Authorization: Bearer student_token`

---

### Step 7: Book Appointment

**POST** `/api/appointments`

Header:
`Authorization: Bearer student_token`

```
{
  "teacherId": "teacher_id",
  "date": "2026-01-20",
  "time": "10:00 AM",
  "purpose": "Project discussion"
}
```

## Save returned appointment ID as appointmentId.

### Step 8: Teacher Login

**POST** `/api/auth/login`

## Save token as teacher_token.

### Step 9: Approve Appointment

**PUT** `/api/appointments/{appointmentId}`

Header:

`Authorization: Bearer teacher_token`

---

### Step 10: Messaging

**POST** `/api/messages (Student sends message)`

**GET** `/api/messages/teacher (Teacher views messages)`

---

### Step 11: Set Teacher Availability

**POST** `/api/availability`

Header:

`Authorization: Bearer teacher_token`

```
{
  "date": "2026-01-22",
  "timeSlots": ["10:00 AM", "11:00 AM"]
}
```

---

### 11. Security and Authorization Testing

The following security validations were performed:

- Students cannot access admin routes
- Teachers cannot access admin routes
- Students cannot approve appointments
- Unapproved students cannot login
- JWT token is required for all protected APIs
- Role-based access control is enforced using middleware

Unauthorized requests return appropriate HTTP status codes (401 or 403).

---
### 12. Conclusion

This backend application successfully implements a secure and scalable Student–Teacher Appointment Booking System.
It follows industry best practices such as JWT-based authentication, modular MVC architecture, and strict role-based authorization.

The system is ready for frontend integration, deployment, and further enhancements.

---
#### Created by 
 ***SAFWAN AHMAD***
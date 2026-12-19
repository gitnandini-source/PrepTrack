# PrepTrack - MERN Stack Application
![Dashboard](Screenshot%202026-12-19%20163428.png)
![Tasks](Screenshot%202026-12-19%20163409.png)

PrepTrack is a web application to help students track their exam preparation,
manage subjects, tasks, and monitor their progress in one place.

## ✨ Features and Functionality
- User Registration & Login (JWT Authentication)
- Add, Edit, Delete Subjects and Study Tasks
- Track progress with dashboard
- Mark tasks as completed
- Responsive design for mobile & desktop

## 🛠️ Technologies Used
- **Frontend:** React.js, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Tools:** Git, GitHub, VS Code, Code0 (AI IDE)

## 🏛️ Application Architecture


### How the App Works:
User (Browser) -> React Frontend -> Express Backend -> MongoDB Database

### 1. Frontend (client/)
- **Pages:** Login, Register, Dashboard, Daily Study Planner
- **Components:** Navbar, Task Card, Progress Bar
- **API Calls:** Axios to connect to Backend

### 2. Backend (server/)
- **Routes:** /api/auth (Login/Register), /api/tasks (Add/Delete Tasks)
- **Controllers:** Handles logic for auth and tasks
- **Middleware:** JWT Auth check, Error handling
- **Models:** User Model, Task Model (Mongoose Schemas)

### 3. Database (MongoDB)
- **Users Collection:** name, email, password (hashed)
- **Tasks Collection:** title, subject, status, date, userId

### Flow Example:
1. User logs in -> Frontend sends email/password to Backend
2. Backend checks MongoDB -> Returns JWT Token
3. User adds a task -> Frontend sends task + Token -> Backend saves in MongoDB
4. Dashboard shows updated tasks from MongoDB

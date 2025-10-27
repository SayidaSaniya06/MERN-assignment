# MERN Task Distribution App

This is a basic MERN stack application for **Admin login, Agent management, CSV upload, and task distribution**.

---

## **Features**

1. **Admin Login**

   * Login with email & password.
   * JWT-based authentication.

2. **Add Agents**

   * Admin can create agents with:

     * Name, Email, Mobile Number with Country Code, Password.

3. **Upload & Distribute Lists**

   * Upload a CSV containing tasks (`FirstName`, `Phone`, `Notes`).
   * Tasks are distributed equally among all agents.
   * Display assigned tasks per agent.

4. **View Agent Data**

   * View distributed tasks grouped by agent.

---

## **Tech Stack**

* **Frontend:** React + Tailwind CSS + Axios
* **Backend:** Node.js + Express
* **Database:** MongoDB (via Mongoose)
* **Authentication:** JWT
* **File Upload:** Multer

---

## **Project Structure**

```
backend/
├─ config/
│  └─ db.js
├─ controllers/
│  ├─ authController.js
│  ├─ agentController.js
│  └─ taskController.js
├─ middleware/
│  ├─ authMiddleware.js
│  └─ uploadMiddleware.js
├─ models/
│  ├─ User.js
│  ├─ Agent.js
│  └─ Task.js
├─ routes/
│  ├─ auth.js
│  ├─ agents.js
│  └─ tasks.js
├─ utils/
│  └─ distribute.js
└─ server.js

frontend/
├─ src/
│  ├─ api/
│  │  └─ axios.js
│  ├─ components/
│  │  └─ Sidebar.jsx
│  ├─ pages/
│  │  ├─ Login.jsx
│  │  ├─ Upload.jsx
│  │  ├─ AgentData.jsx
│  │  └─ Dashboard.jsx
│  └─ App.jsx

|Screenshots

```

---

## **Setup Instructions**

### **1. Backend Setup**

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd backend
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/`:

   ```
   MONGO_URI=mongodb://127.0.0.1:27017/mern_assignment
   JWT_SECRET=yourSecretKey
   PORT=5000
   ```
4. Start the server:

   ```bash
   npm run dev
   ```

   > The backend runs on `http://localhost:5000`.

---

### **2. Frontend Setup**

1. Navigate to frontend:

   ```bash
   cd frontend
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the React app:

   ```bash
   npm start
   ```

   > The frontend runs on `http://localhost:3000`.

---

## **API Testing (Postman)**

**Base URL:**

```
http://localhost:5000/api
```

### 1. Register Admin

```
POST /auth/create-admin
Body (JSON):
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

### 2. Login Admin

```
POST /auth/login
Body (JSON):
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

> Copy `token` from response and use in Authorization header for other requests.

### 3. Add Agent

```
POST /agents/add
Headers:
Authorization: Bearer <token>
Body (JSON):
{
  "name": "Agent One",
  "email": "agent1@example.com",
  "countryCode": "+91",
  "mobile": "9876543210",
  "password": "Agent@123"
}
```

### 4. Get All Agents

```
GET /agents/list
Headers:
Authorization: Bearer <token>
```

### 5. Upload CSV & Distribute Tasks

```
POST /tasks/upload
Headers:
Authorization: Bearer <token>
Content-Type: multipart/form-data
Body: file=<upload.csv>
```

**CSV format:**

```csv
FirstName,Phone,Notes
User01,+919000000001,Test contact 1
User02,+919000000002,Test contact 2
```

### 6. Get Distributed Tasks

```
GET /tasks/list
Headers:
Authorization: Bearer <token>
```

---

## **Notes**

* Ensure MongoDB is running locally or use a cloud URI.
* CSV columns must be exactly: `FirstName`, `Phone`, `Notes`.
* Task distribution is automatic among all agents for the logged-in admin.
* Uploaded files are temporarily stored in `backend/uploads/` and deleted after processing.
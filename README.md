# 📝 Task Manager App (React Native + Node.js)

A simple full-stack **To-Do List App** built using **React Native (Expo)** for the frontend and **Node.js + Express** for the backend.  
Tasks are stored locally in a JSON file (`tasks.json`), allowing easy CRUD operations without a database.



## 🚀 Tech Stack

 ***Frontend (Mobile App)***
- React Native (Expo)
- Axios (for API calls)
- FlatList, Hooks (`useState`, `useEffect`)

***Backend (API Server)***
- Node.js
- Express
- CORS
- File System (`fs`) for local data storage

***Dev Tools:***
VS Code, Thunder Client, Git/GitHub

---

## ⚙️ Setup Instructions

### 🖥️ Backend Setup (Node.js + Express)

1. Navigate to the backend folder:
   ```bash
   cd backend

2. Install dependencies:
   ```bash
   npm install express cors

3. Start the backend server:
    ```bash
    node server.js

4. You should see:
    ```bash
    🚀 Server running on http://localhost:5000
    📝 API endpoints available at http://localhost:5000/api/tasks


### 📱 Frontend Setup (React Native + Expo)

1. Go to the frontend folder:
    ```bash
    cd frontend

2. Install dependencies:
    ```bash
    npm install
    npm install axios

3. Update your local IP in src/services/api.js:
    ```bash
    const API_BASE_URL = 'http://localhost:{Your Port NO}/api';

4. Run the app:
    ```bash
    npx expo start

Scan the QR code using Expo Go app (Android/iOS).
## 🧩 Features

* ✅ View all tasks

* ➕ Add new tasks (title + description)

* 🔄 Toggle task status (Pending ↔ Completed)

* 🔍 Search tasks by title

* 🎯 Filter tasks by status

* ♻️ Clear filters

* 🧠 Data persistence — tasks saved locally in tasks.json
## API Endpoints :

### Base URL:
    http://localhost:5000/api/tasks
### GET all Tasks

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| GET    | /api/tasks     | Get all Tasks    |

### Filter By Status

| Method | Endpoint             | Description               |
| ------ | -------------------- | ------------------------- |
| GET   | /api/tasks?status=pending| Filter By Status  |


### Search By Title

| Method | Endpoint             | Description               |
| ------ | -------------------- | ------------------------- |
| GET   | /api/tasks?search=home|Search By Title     |


### Create New Task

| Method | Endpoint | Description  |
| ------ | ---------------------------------- | -------------------------- |
| POST   | /api/tasks      | Create New Tasks ({ "title": "Do laundry", "description": "Finish before 8PM" })     |


### Update Task Status

| Method | Endpoint | Description  |
| ------ | ---------------------------------- | -------------------------- |
| PUT   | /api/tasks/:id     | Update task status ({ "status": "completed" } )    |

---



## 🧠 Explanation

### How It Works

#### 🖥️ Frontend (React Native)
- Sends API requests using **Axios** (`taskAPI` in `api.js`)
- Displays task list using **FlatList**
- Manages **search/filter UI** using `SearchBar`
- Allows creating new tasks through `TaskForm`

#### ⚙️ Backend (Node + Express)
- Receives requests via routes (`taskRoutes.js`)
- Uses controllers (`taskController.js`) to handle logic
- Stores data in `tasks.json` via `TaskModel.js`

---

### 🔁 Data Flow Example
```
User → presses "Add Task"
→ taskAPI.createTask() → POST /api/tasks
→ Express saves in tasks.json
→ React Native reloads tasks via GET /api/tasks

```



---

### 🧩 Folder Responsibilities

| Folder | Description |
|:--------|:-------------|
| `/backend/models` | Data model using file system |
| `/backend/controllers` | Handles business logic |
| `/backend/routes` | API endpoints |
| `/frontend/src/screens` | App screens (main UI) |
| `/frontend/src/components` | Reusable UI parts |
| `/frontend/src/services` | API helper (Axios) |

---




## Screenshots

### Add New Task
![Image Alt](https://github.com/Bhanodhar/REACT_NATIVE_TODO_LIST/blob/main/frontend/assets/images/addtask.jpg?raw=true)

### All Tasks
![Image Alt](https://github.com/Bhanodhar/REACT_NATIVE_TODO_LIST/blob/main/frontend/assets/images/alltasks.jpg?raw=true)

### Completed Tasks 
![Image Alt](https://github.com/Bhanodhar/REACT_NATIVE_TODO_LIST/blob/main/frontend/assets/images/completed.jpg?raw=true)


### Pending Tasks 
![Image Alt](https://github.com/Bhanodhar/REACT_NATIVE_TODO_LIST/blob/main/frontend/assets/images/pending.jpg?raw=true)


### Search Tasks 
![Image Alt](https://github.com/Bhanodhar/REACT_NATIVE_TODO_LIST/blob/main/frontend/assets/images/search.jpg?raw=true)


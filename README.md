# 🚀 Satyam Kumar — MERN Stack Portfolio

A full-stack portfolio built with **MongoDB + Express + React + Node.js**

## 📁 Project Structure
```
satyam-mern/
├── client/                 ← React frontend
│   ├── src/
│   │   ├── components/     ← Cursor, Navbar, Hero, Skills, Projects...
│   │   ├── api.js          ← All API calls (axios)
│   │   ├── App.jsx         ← Fetches all data from backend
│   │   └── index.css       ← Global styles
│   └── package.json
├── server/                 ← Node.js + Express backend
│   ├── models/             ← MongoDB Schemas (Project, Skill, Education...)
│   ├── routes/             ← REST API routes
│   ├── seed.js             ← Auto-populates DB on first run
│   ├── index.js            ← Main server entry
│   ├── .env                ← Environment variables
│   └── package.json
└── package.json            ← Root (runs both together)
```

## ⚡ Setup & Run

### Step 1 — Install MongoDB
Download & install from: https://www.mongodb.com/try/download/community
Make sure MongoDB is running locally on port 27017.

### Step 2 — Install dependencies
```bash
# In the root folder
npm run install-all
```
This installs root, client, and server dependencies.

### Step 3 — Run both server & client
```bash
npm run dev
```
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Step 4 — First run
On first start, the server **auto-seeds MongoDB** with all your data (projects, skills, education, certifications, etc.)

---

## 🌐 API Endpoints
| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | /api/profile          | Get profile info      |
| GET    | /api/projects         | Get all projects      |
| POST   | /api/projects         | Add new project       |
| GET    | /api/skills           | Get all skills        |
| GET    | /api/education        | Get education list    |
| GET    | /api/achievements     | Get achievements      |
| GET    | /api/certifications   | Get certifications    |
| POST   | /api/contact          | Submit contact form   |
| GET    | /api/contact          | View all messages     |
| GET    | /api/health           | Server health check   |

---

## ✏️ Update Your Data
All your info is stored in **MongoDB**. To change it:
1. Edit `server/seed.js` with your new data
2. Delete the DB and restart: it will re-seed automatically
   OR connect to MongoDB Compass and edit directly

## 🌍 Deploy
- **Frontend**: Deploy `client/` to Netlify or Vercel
- **Backend**: Deploy `server/` to Render.com (free tier)
- **Database**: Use MongoDB Atlas (free cloud MongoDB)
  - Replace `MONGO_URI` in `.env` with your Atlas connection string

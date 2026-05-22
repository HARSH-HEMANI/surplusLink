# 🌿 SurplusLink

**Reduce Food Waste. Feed The Hungry.**

SurplusLink is a full-stack web platform (MERN) that connects food donors (restaurants, bakeries, grocery stores) with NGOs to ensure surplus food is redistributed rather than wasted.

---

## 🏗️ Project Structure

```
surplusLink/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── api/               # Axios HTTP client
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # Auth state management (Context API)
│   │   ├── pages/             # All page components
│   │   ├── utils/             # Helper functions
│   │   ├── App.jsx            # Root routing
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Design system & global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                    # Express Backend
│   ├── config/db.js           # MongoDB connection
│   ├── controllers/           # Route handlers (business logic)
│   ├── middleware/             # Auth (JWT) & file upload (Multer)
│   ├── models/                # Mongoose schemas
│   ├── routes/                # RESTful API routes
│   ├── uploads/               # Uploaded images (local storage)
│   ├── server.js              # Express entry point
│   ├── .env                   # Environment variables
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org/)
- **MongoDB Community Server** — [Install Guide](#mongodb-installation)

### MongoDB Installation

Since you don't have MongoDB installed, follow these steps:

1. **Download MongoDB Community Server**
   - Go to: https://www.mongodb.com/try/download/community
   - Choose **Windows** → **MSI** package → Download

2. **Install**
   - Run the downloaded `.msi` installer
   - Choose **"Complete"** installation
   - ✅ Check **"Install MongoDB as a Service"** (this runs it automatically)
   - ✅ Check **"Install MongoDB Compass"** (optional GUI tool)

3. **Verify Installation**
   ```bash
   mongosh
   ```
   If you see a MongoDB shell prompt, you're good to go!

4. **The server will auto-connect** to `mongodb://localhost:27017/surpluslink`

> **Alternative: MongoDB Atlas (Cloud)**
> If you prefer cloud hosting, sign up at https://www.mongodb.com/atlas/database
> (free tier available). Then update `server/.env` with your Atlas connection string.

---

### Running the Application

**1. Install dependencies (both client & server):**

```bash
cd server
npm install

cd ../client
npm install
```

**2. Start the backend server:**

```bash
cd server
npm run dev
```

The server will start on **http://localhost:5000**

**3. Start the React frontend (in a new terminal):**

```bash
cd client
npm run dev
```

The client will start on **http://localhost:5173**

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Surplus
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/surplus` | Browse all (with filters) |
| GET | `/api/surplus/my` | Donor's listings |
| GET | `/api/surplus/:id` | Item details |
| POST | `/api/surplus` | Create listing (donor) |
| PUT | `/api/surplus/:id` | Update listing (donor) |
| DELETE | `/api/surplus/:id` | Delete listing (donor) |

### Requests
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/requests` | Claim surplus (NGO) |
| GET | `/api/requests/my` | My requests |
| PUT | `/api/requests/:id` | Update status |

### Users & Impact
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get profile |
| PUT | `/api/users/profile` | Update profile |
| GET | `/api/impact` | Platform statistics |

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--forest-green` | `#1B4332` | Primary headings, buttons |
| `--vibrant-green` | `#70E000` | Accents, success states |
| `--mint` | `#D8F3DC` | Section backgrounds |
| `--text-primary` | `#2D3142` | Body text |
| Font | Inter | All typography |

---

## 🛡️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, Chart.js |
| State | React Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (JSON Web Tokens), bcrypt |
| Uploads | Multer (local disk) |
| Styling | Vanilla CSS (custom design system) |

---

## 📄 License

This project is for educational purposes.

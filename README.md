# ClubHub 🎓

A full-stack web application for managing and exploring clubs at **PES University**. ClubHub provides two distinct experiences — one for students browsing clubs, and one for club members managing their club's presence.

---

## ✨ Features

### 👨‍🎓 Student View
- Browse clubs by category: **Technical**, **Sports**, and **Cultural**
- View detailed club profiles including description, tagline, domains, and member count
- Explore club **Events**, **Projects**, and **Recruitments**
- Save favourite clubs for quick access
- Apply to clubs via recruitment links

### 🏛️ Club Member View
- Secure login per club using JWT authentication
- View and manage club dashboard
- Add/edit club **Events** (name, date, venue, eligibility, link)
- Add/edit club **Projects**
- Post and manage **Recruitment drives** (domain, mode, venue, deadline, form link)
- Edit club details (description, about, tagline, etc.)

---

## 🛠️ Tech Stack

### Frontend
| Tech | Purpose |
|---|---|
| React 19 | UI framework |
| React Router v7 | Client-side routing |
| Axios | HTTP requests to backend |
| Lucide React | Icons |
| Vite | Build tool & dev server |
| CSS Modules | Per-component styling |

### Backend
| Tech | Purpose |
|---|---|
| Node.js + Express 5 | REST API server |
| MongoDB + Mongoose | Database & ODM |
| JWT (jsonwebtoken) | Authentication |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin request support |

---

## 📁 Project Structure

```
clubhub-main/
└── playground/
    ├── src/                      # React frontend
    │   ├── main.jsx              # App entry point & routes
    │   ├── RoleSelection.jsx     # Landing page (Student / Club Member)
    │   ├── clublogin.jsx         # Club member login
    │   ├── club_info.jsx         # Club dashboard (for logged-in club members)
    │   ├── ClubHomePage.jsx      # Public club detail page (for students)
    │   ├── ClubEvents.jsx        # Events tab
    │   ├── ClubProjects.jsx      # Projects tab
    │   ├── ClubRecruitments.jsx  # Recruitments tab
    │   ├── FavouritesPage.jsx    # Saved favourites page
    │   ├── context/
    │   │   └── FavoritesContext.jsx  # Global favourites state
    │   └── Clubs/
    │       ├── ClubCategories.jsx    # Category selection for students
    │       ├── TechnicalClubs.jsx    # Technical clubs listing
    │       ├── SportsClubs.jsx       # Sports clubs listing
    │       └── CulturalClubs.jsx     # Cultural clubs listing
    │
    ├── server/                   # Express backend
    │   ├── server.js             # Entry point, middleware, DB connection
    │   ├── seed.js               # Script to seed initial club data
    │   ├── models/
    │   │   ├── Club.js           # Club schema
    │   │   ├── Event.js          # Event schema
    │   │   ├── Project.js        # Project schema
    │   │   └── Recruitment.js    # Recruitment schema
    │   ├── routes/
    │   │   ├── authRoutes.js     # POST /api/auth/login
    │   │   ├── clubRoutes.js     # GET/PUT /api/clubs
    │   │   ├── eventRoutes.js    # CRUD /api/events
    │   │   ├── projectRoutes.js  # CRUD /api/projects
    │   │   └── recruitments.js   # CRUD /api/recruitments
    │   └── middleware/
    │       └── auth.js           # JWT verification middleware
    │
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/clubhub.git
cd clubhub/playground
```

### 2. Set up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
```env
MONGO_URI=mongodb://localhost:27017/clubDB
JWT_SECRET=your_secret_key_here
PORT=5000
```

Seed the database with initial club data:
```bash
node seed.js
```

Start the backend server:
```bash
node server.js
# or with auto-reload:
npx nodemon server.js
```

The server will run at `http://localhost:5000`.

### 3. Set up the Frontend

From the `playground/` directory:
```bash
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

---

## 🔌 API Reference

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Club member login (returns JWT) |

### Clubs
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/clubs` | List all clubs (filter by `?category=`) |
| GET | `/api/clubs/:name` | Get a specific club |
| PUT | `/api/clubs/:name` | Update club details *(auth required)* |

### Events
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events?clubName=` | Get events for a club |
| POST | `/api/events` | Create an event *(auth required)* |
| PUT | `/api/events/:id` | Update an event *(auth required)* |
| DELETE | `/api/events/:id` | Delete an event *(auth required)* |

### Projects
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects?clubName=` | Get projects for a club |
| POST | `/api/projects` | Create a project *(auth required)* |
| DELETE | `/api/projects/:id` | Delete a project *(auth required)* |

### Recruitments
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recruitments?clubName=` | Get recruitments for a club |
| POST | `/api/recruitments` | Create a recruitment post *(auth required)* |
| DELETE | `/api/recruitments/:id` | Delete a recruitment post *(auth required)* |

---

## 🔐 Authentication

Club members log in using their club name and a password derived by the pattern:

```
password = <clubname_lowercase>_pes
```

For example, the password for **Epsilon** is `epsilon_pes`.

On successful login, a JWT is issued (valid for 12 hours) and stored client-side. Protected routes verify this token via the `requireAuth` middleware.

> ⚠️ **Note:** This is a simple authentication scheme suitable for a college internal tool. For production use, consider proper per-user password management.

---

## 🌱 Database Seeding

The `server/seed.js` script pre-populates the database with clubs across three categories:

- **Technical:** Epsilon, QForest, PES Robotics, Pixelate, and more
- **Sports:** Football, Basketball, Cricket clubs, etc.
- **Cultural:** Dance, Music, Drama clubs, etc.

Run it once after setting up your MongoDB connection:
```bash
cd server
node seed.js
```

> ⚠️ The seed script **deletes all existing clubs** before inserting. Do not run it on a database with important data.

---

## 🧭 App Routes

| Route | Component | Access |
|---|---|---|
| `/` | RoleSelection | Public |
| `/club-login` | ClubLogin | Public |
| `/dashboard` | ClubDashboard | Club Members |
| `/club/:clubName` | ClubDashboard | Club Members |
| `/student-home` | ClubCategories | Students |
| `/technical-clubs` | TechnicalClubs | Students |
| `/sports-clubs` | SportsClubs | Students |
| `/cultural-clubs` | CulturalClubs | Students |
| `/club` | ClubHomePage | Students |
| `/favourites` | FavouritesPage | Students |
| `/recruitments` | ClubRecruitments | Students |
| `/club/:clubName/recruitments` | ClubRecruitments | Club Members |

---

## 📌 Notes

- Favourites are managed via React Context (`FavoritesContext`) and stored in-memory (not persisted across sessions).
- The frontend uses Vite's default dev server on port 5173; ensure the backend is running on port 5000 for API calls to work.
- No `.env` file is committed — you must create one manually in `server/` before running the backend.

---

## 🙌 Acknowledgements

Built as a college project for **PES University** to help students discover clubs and help club members manage their presence on campus.

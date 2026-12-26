# Weathered Palette

<div align="center">

<img src="./assets/weathered-palette-demo.gif" alt="Animated Weathered Palette preview" width="100%">

<br>

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenWeather](https://img.shields.io/badge/OpenWeather-API-EB6E4B?logo=openweathermap&logoColor=white)](https://openweathermap.org/)
[![License](https://img.shields.io/badge/License-Not%20Specified-lightgrey)](#license)

**A cinematic weather experience that turns live conditions into personalized movies, songs, and meals.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Weathered%20Palette-22C55E?logo=render&logoColor=white)](https://su-booking.onrender.com/)

[Features](#-features) · [How It Works](#-how-it-works) · [Architecture](#-architecture) · [Run Locally](#-run-locally) · [API](#-api-overview)

</div>

---

## 🌦️ What Is Weathered Palette?

Weathered Palette is a full-stack MERN application that asks **“What should I enjoy in this weather?”** It combines live OpenWeather data with a MongoDB catalogue to create a context-aware entertainment and food experience.

The interface changes with the atmosphere: a cinematic background, weather-aware greetings, dynamic recommendations, and smooth card navigation make every search feel like a small story.

> 🚀 **Try the live project:** [https://su-booking.onrender.com/](https://su-booking.onrender.com/)

<div align="center">

| 🌡️ Live Weather | 🎬 Curated Movies | 🎵 Curated Songs | 🍛 Local Meals |
|---|---|---|---|
| Search by city or use your location | Matched by weather condition | Spotify or YouTube playback | Matched by country, weather, and meal time |

</div>

---

## ✨ Features

### For Visitors

- 🔎 Search weather by city name or browser geolocation
- 🌡️ View temperature, feels-like temperature, humidity, and condition
- 🎬 Receive weather-matched movie recommendations
- 🎵 Explore weather-matched songs with Spotify or YouTube embeds
- 🍛 Discover meals based on country, weather, and local time
- 🔄 Browse through recommendation cards with previous/next controls
- 🔍 Search recommendation titles inside the current result set
- 🌙 Automatic day/night and time-based greetings
- 🎞️ Animated cinematic background with film-grain styling

### For Registered Users

- 📝 Create an account and log in with JWT authentication
- ❤️ Like or unlike movie, song, and food recommendations
- 💾 Persist likes in MongoDB
- 🔐 Access protected routes with role-aware navigation

### For Administrators

- 🛠️ Add, edit, filter, and delete catalogue items
- 🏷️ Manage weather tags, meal time, country, ratings, links, and images
- 🔒 Access the admin panel through protected admin-only routing

---

## 🔄 How It Works

```mermaid
flowchart LR
    A([User]) --> B[Search City / Location]
    B --> C[OpenWeather API]
    C --> D{Weather + Country + Time}
    D --> E[Express Recommendation API]
    E --> F[(MongoDB Catalogue)]
    F --> G[Weather-matched Items]
    G --> H[Movie Card]
    G --> I[Song Card]
    G --> J[Meal Card]
    H --> K{User Likes?}
    I --> K
    J --> K
    K -->|Yes| L[(Saved Likes)]
    K -->|No| M[Continue Browsing]
```

1. The React app captures a city or browser coordinates.
2. OpenWeather returns condition, temperature, country, and icon data.
3. The frontend sends that context to `/api/recommend`.
4. The backend maps the condition to a catalogue tag and applies country/time filters.
5. MongoDB returns ranked movies, songs, and meals.
6. The UI presents each category as a navigable card and lets users save likes.

---

## 🧭 Architecture

```mermaid
flowchart TB
    subgraph Client["React Frontend"]
        UI[Weather Search + Cinematic UI]
        REC[Recommendation Cards]
        AUTH[Login / Register]
        ADMIN[Admin Panel]
    end

    subgraph Server["Node + Express Backend"]
        ROUTES[API Routes]
        JWT[JWT Authentication]
        FILTER[Weather / Country / Time Matching]
    end

    subgraph Data["Data + External Services"]
        DB[(MongoDB)]
        WEATHER[OpenWeather API]
        MEDIA[Spotify / YouTube / Ordering Links]
    end

    UI --> WEATHER
    UI --> ROUTES
    REC --> ROUTES
    AUTH --> JWT
    ADMIN --> JWT
    ROUTES --> FILTER
    FILTER --> DB
    REC --> MEDIA
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 18, React Router 7 | Pages, routing, state, and interactive cards |
| UI | Framer Motion, CSS | Motion, glass effects, and cinematic visuals |
| HTTP | Axios | API calls and JWT request headers |
| Backend | Node.js, Express 4 | REST API and static frontend hosting |
| Database | MongoDB, Mongoose 7 | Users, likes, and recommendation catalogue |
| Authentication | bcryptjs, JSON Web Tokens | Password hashing and protected routes |
| Weather | OpenWeather API | Live conditions and location data |
| Media | Spotify embeds, YouTube embeds | Rich song and movie playback |

---

## 📁 Project Structure

```text
weathered-palette-mern/
├── backend/
│   ├── middleware/             # JWT authorization
│   ├── models/                 # Item, Like, and User schemas
│   ├── routes/                 # auth, likes, recommend, admin
│   ├── seed/                   # catalogue seed data
│   └── server.js               # Express entry point
├── frontend/
│   ├── public/                 # static public files
│   └── src/
│       ├── components/          # weather, cards, navbar, background
│       ├── pages/              # login, register, admin
│       └── utils/              # API and weather-key helpers
├── assets/
│   └── weathered-palette-demo.gif
├── package.json                # root start/build scripts
└── README.md
```

---

## 🚀 Run Locally

### 1. Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally, or a MongoDB Atlas connection string
- An OpenWeather API key

### 2. Clone the Repository

```bash
git clone https://github.com/SudarshanSanal/weathered-palette-project.git
cd weathered-palette-project
```

### 3. Install Dependencies

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 4. Configure the Backend

Create `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/weathered_palette
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGIN=http://localhost:3000
PORT=5000
```

> If `MONGO_URI` is omitted, the server attempts the local MongoDB fallback URI.

### 5. Configure the Weather API

Open `frontend/src/utils/weatherKey.js` and replace the existing key with your own OpenWeather API key.

For a different backend URL, create `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000
```

### 6. Seed the Catalogue

```bash
npm run seed --prefix backend
```

### 7. Start Development Servers

Run the backend:

```bash
npm run dev --prefix backend
```

In a second terminal, run the frontend:

```bash
npm start --prefix frontend
```

Open `http://localhost:3000`.

### Production Build

The root build command creates the React production bundle:

```bash
npm run build
```

The Express server serves `frontend/build` and falls back to `index.html` for client-side routes.

---

## 📡 API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Register a standard user |
| `POST` | `/api/auth/login` | Authenticate and receive a JWT |
| `GET` | `/api/recommend` | Get weather-matched movies, songs, and meals |
| `POST` | `/api/likes/like` | Save a recommendation like |
| `POST` | `/api/likes/unlike` | Remove a recommendation like |
| `GET` | `/api/likes/user-likes/:userId` | Retrieve a user's saved likes |
| `GET` | `/api/admin/all` | List catalogue items (protected) |
| `POST` | `/api/admin/add` | Add a catalogue item (admin only) |
| `PUT` | `/api/admin/update/:id` | Update a catalogue item (admin only) |
| `DELETE` | `/api/admin/delete/:id` | Delete a catalogue item (admin only) |

The recommendation endpoint accepts:

```text
condition=Rain
country=IN
temp=24
timeTag=14
```

The backend normalizes the condition, determines the current meal period, and applies matching catalogue tags.

---

## 🧪 Quality and Debugging Notes

- Check browser developer tools for Axios request errors.
- Confirm MongoDB is running before starting the backend.
- Confirm `CORS_ORIGIN` matches the frontend URL.
- Confirm the OpenWeather key is active and valid.
- Run the seed command after creating a fresh database.
- Use `npm run build --prefix frontend` to verify the production frontend bundle.

---

## 🔐 Security Note

The project uses JWT authentication and bcrypt password hashing. Before deploying:

- Replace the default JWT secret with a strong environment variable.
- Keep API keys and database credentials outside source control.
- Restrict CORS origins to trusted domains.
- Add production-grade rate limiting, validation, and HTTPS.

---

## 📄 License

No license is currently specified in this repository. Add a license file before using the project for commercial or public distribution.

---

<div align="center">

### Weather in. Wonder out.

Made for weather-driven discovery.

</div>

# 🎮 Kalki – The Avatar

> A story-driven **Visual Novel Web Game** set on Mars in the future — where five friends embark on a mission to restore Earth using the ancient Five Elements (Panch Tatva).

🔗 **[Play Live Demo](https://kalkitheavatar.netlify.app)**

---

## 📖 About The Game

Humanity has abandoned Earth after destroying it. Now living on Mars, five young friends — Hydro, Pyro, Aero, Geo, and Lux — discover a mysterious chest left by an ancient astrologer. Inside: a map of Earth pointing to five Elemental Stones that could restore the planet.

Their journey begins.

This is **Chapter 1** of a multi-chapter visual novel — built entirely from scratch as a 2nd-year college project.

---

## ✨ Features

- 🎬 **Cinematic Story Engine** — 51-scene scripted story with typewriter dialogue effect
- 🖼️ **Dynamic Backgrounds** — Smooth crossfade transitions between scene backgrounds
- 🎥 **Video Cutscenes** — Integrated video playback between story chapters
- 🎭 **Character Avatars** — Per-character speaker portraits with glowing UI
- 🕹️ **Embedded Mini-Games** — Story-gated puzzle games (lock cracking, image puzzle) via iframe
- ⏭️ **Skip / Prev / Next** — Full playback controls with history tracking
- ⏸️ **Pause Menu** — Resume, Restart, or return to Home mid-game
- 💾 **Progress Tracking** — Chapter unlock system via MongoDB (logged-in users) or localStorage (guests)
- 🔐 **User Authentication** — JWT-based login; progress saved to database per user
- 📱 **Responsive UI** — Glassmorphism design, works across screen sizes

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Auth | JWT (JSON Web Tokens) |
| Hosting | Netlify (Frontend) |
| Design | Custom Glassmorphism UI |

---

## 🏗️ Project Structure

```
kalki-The-Avatar/
├── public/
│   ├── homepage/         # Landing & login pages
│   ├── chapter1/         # Story scenes, backgrounds, portraits
│   │   ├── story1.html   # Main game engine (Chapter 1)
│   │   ├── lock_game.html    # Mini-game 1 — Lock puzzle
│   │   └── image_game.html   # Mini-game 2 — Image puzzle
│   └── chapter2/         # Chapter 2 scenes
├── models/               # MongoDB user & progress schemas
├── server.js             # Express API (auth + level completion)
├── package.json
└── .env                  # Environment variables
```

---

## 🎮 How To Play

1. Visit **[kalkitheavatar.netlify.app](https://kalkitheavatar.netlify.app)**
2. Create an account or play as Guest
3. Click **Next** to advance the story
4. When a mini-game appears — complete it to unlock the next chapter
5. Your progress is saved automatically

---

## 🔌 API Endpoints

```
POST /api/register        → Create new user account
POST /api/login           → Login & receive JWT token
POST /api/complete-level  → Save chapter completion to database
```

---

## 🚀 Run Locally

```bash
# Clone the repository
git clone https://github.com/aaryan-singh123/kalki-The-Avatar.git

# Install dependencies
cd kalki-The-Avatar
npm install

# Add environment variables
# Create .env file with:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret

# Start the server
node server.js

# Open in browser
# http://localhost:3000
```

---

## 📸 Screenshots

> *(Add screenshots of the game here — homepage, story scene, mini-game)*

---

## 💡 What I Learned

- Building a **custom game engine** from scratch with vanilla JS (no frameworks)
- Managing **complex application state** (scene index, typing state, skip mode, pause, history stack)
- **iframe-based communication** using `postMessage` for mini-game integration
- **JWT authentication** flow with Node.js + MongoDB
- **Smooth UI transitions** — crossfade backgrounds, typewriter effects, glassmorphism design

---

## 👨‍💻 Author

**AaryanKumar Singh**  
BSC IT — Mumbai University  
[GitHub](https://github.com/aaryan-singh123) · [Email](mailto:aaksingh909@gmail.com)

---

> *"Built as a 2nd-year college project — every line of code written by hand."* 🚀

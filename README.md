# QuickNote

> A full-stack single-page notes application. Write, edit, search, and delete notes with a modern SaaS-style UI — backed by a REST API and persistent SQLite database.

![Tech Stack](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)
![Python](https://img.shields.io/badge/Python-3.11+-3776ab?style=flat-square&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=flat-square&logo=flask)
![SQLite](https://img.shields.io/badge/SQLite-3-003b57?style=flat-square&logo=sqlite)

---

## Features

- ✍️ **Create** notes with title + content
- ✏️ **Edit** notes inline
- 🗑️ **Delete** with confirm guard
- 🔍 **Search** notes in real-time (client-side)
- ⏱️ **Timestamps** — relative ("3 minutes ago") + full date tooltip
- 💾 **Persistent** — SQLite via SQLAlchemy ORM
- 🌙 **Dark / Light mode** — respects system preference, persisted in localStorage
- 📱 **Responsive** — mobile-first two-column layout
- 🔔 **Toast notifications** for all actions
- ⚡ **Skeleton loading** states
- 🧩 **Empty state** illustrations

---

## Project Structure

```
quicknote/
├── backend/
│   ├── app.py                  # Flask application factory
│   ├── requirements.txt
│   ├── .env.example
│   ├── config/
│   │   ├── __init__.py
│   │   ├── settings.py         # Environment-based config
│   │   └── database.py         # SQLAlchemy instance
│   ├── models/
│   │   ├── __init__.py
│   │   └── note.py             # Note ORM model
│   └── routes/
│       ├── __init__.py
│       └── notes.py            # CRUD blueprint
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    └── src/
        ├── main.jsx            # React entry + Toaster
        ├── App.jsx             # Root component
        ├── index.css           # Tailwind + custom utilities
        ├── services/
        │   └── notes.service.js  # Axios API layer
        ├── hooks/
        │   ├── useNotes.js     # Note state + async ops
        │   └── useTheme.js     # Dark/light toggle
        ├── utils/
        │   └── date.js         # date-fns helpers
        └── components/
            ├── Icons.jsx       # Inline SVG icon set
            ├── Navbar.jsx
            ├── NoteForm.jsx    # Create + Edit form
            ├── NoteCard.jsx    # Note display card
            ├── SearchBar.jsx
            ├── SkeletonList.jsx
            ├── EmptyState.jsx
            └── Footer.jsx
```

---

## API Reference

| Method | Endpoint          | Description             |
|--------|-------------------|-------------------------|
| GET    | `/api/notes`      | Fetch all notes (newest first) |
| POST   | `/api/notes`      | Create a note           |
| PUT    | `/api/notes/:id`  | Update a note by ID     |
| DELETE | `/api/notes/:id`  | Delete a note by ID     |

All responses follow the envelope:
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

---

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- npm 9+

---

### Backend Setup

```bash
# 1. Navigate to backend
cd quicknote/backend

# 2. Create virtual environment
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Copy env file
cp .env.example .env

# 5. Start the server
python app.py
```

Backend runs at: **http://localhost:5000**  
Health check: **http://localhost:5000/**

---

### Frontend Setup

```bash
# 1. Navigate to frontend (new terminal)
cd quicknote/frontend

# 2. Install dependencies
npm install

# 3. Copy env file
cp .env.example .env

# 4. Start dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## Environment Variables

### Backend (`backend/.env`)

| Variable        | Default                          | Description                |
|-----------------|----------------------------------|----------------------------|
| `SECRET_KEY`    | `dev-secret-key-...`             | Flask session secret       |
| `DEBUG`         | `True`                           | Flask debug mode           |
| `HOST`          | `0.0.0.0`                        | Bind address               |
| `PORT`          | `5000`                           | Server port                |
| `DATABASE_URL`  | `sqlite:///quicknote.db`         | SQLAlchemy DB URL          |

### Frontend (`frontend/.env`)

| Variable             | Default                     | Description       |
|----------------------|-----------------------------|-------------------|
| `VITE_API_BASE_URL`  | `http://localhost:5000`     | Backend base URL  |

---

## Troubleshooting

### CORS errors
The backend uses `flask-cors` with `origins: "*"`. If you see CORS errors:
- Ensure the Flask server is running on port `5000`
- Check `VITE_API_BASE_URL` in `frontend/.env`

### Port already in use
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Database not found
The SQLite file is auto-created at `backend/quicknote.db` on first run via `db.create_all()`. If missing, just restart the Flask server.

### Module not found (Python)
```bash
# Ensure venv is activated
source venv/bin/activate   # macOS/Linux
venv\Scripts\activate      # Windows

pip install -r requirements.txt
```

### npm install fails
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Git Setup

```bash
# Initialise repository
git init
git add .
git commit -m "feat: initial commit — QuickNote full-stack app"

# Connect to GitHub
git remote add origin https://github.com/<username>/quicknote.git
git branch -M main
git push -u origin main
```

### Suggested commit messages

```
feat: add note creation with form validation
feat: implement inline edit with optimistic update
feat: add delete confirmation guard
feat: add real-time client-side search
feat: implement dark/light theme with persistence
fix: handle CORS preflight for PUT/DELETE
fix: update_at not refreshing on SQLite — use manual assign
chore: add requirements.txt and package.json
docs: add README with setup instructions
style: refine glassmorphism card hover states
```

---

## VS Code Extensions

| Extension | ID |
|-----------|-----|
| Python | `ms-python.python` |
| Pylance | `ms-python.vscode-pylance` |
| ES7 React Snippets | `dsznajder.es7-react-js-snippets` |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss` |
| Prettier | `esbenp.prettier-vscode` |
| REST Client | `humao.rest-client` |
| GitLens | `eamodio.gitlens` |

---

## Future Improvements

- [ ] **Authentication** — JWT login/register with user-scoped notes
- [ ] **Tags / categories** — colour-coded label system
- [ ] **Markdown support** — render notes with syntax highlighting
- [ ] **Pin notes** — keep important notes at the top
- [ ] **Pagination / infinite scroll** — for large note collections
- [ ] **Full-text search** — server-side with SQLite FTS5
- [ ] **Export** — download notes as PDF or Markdown
- [ ] **Keyboard shortcuts** — `Ctrl+Enter` to save, `Esc` to cancel
- [ ] **PostgreSQL** — swap SQLite for Postgres in production
- [ ] **Docker** — `docker-compose.yml` for one-command startup
- [ ] **Deploy** — Railway (backend) + Vercel (frontend)

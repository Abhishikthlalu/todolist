# To-Do List Application

A full-stack to-do list application with Flask backend and vanilla JavaScript frontend, using SQLite for persistent local storage.

## Architecture

- **Backend**: Flask (Python) with SQLite database
- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Database**: SQLite (local file-based)

## Quick Start

### Prerequisites
- Python 3.9+
- Node.js/npm (optional, for frontend enhancements)

### Backend Setup

1. **Install dependencies**:
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Run the backend**:
   ```bash
   python app.py
   ```
   - Backend runs on `http://localhost:3000`
   - SQLite database created automatically as `tasks.db`

### Frontend Setup

1. **Start a local server**:
   ```bash
   cd frontend
   python3 -m http.server 8000
   ```
   - Frontend available at `http://localhost:8000`

2. **Open in browser**:
   - Visit `http://localhost:8000`

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/<id>` - Update a task
- `DELETE /api/tasks/<id>` - Delete a task
- `GET /api/health` - Health check

## Features

✅ Create, read, update, delete tasks
✅ Mark tasks as complete/incomplete
✅ Filter tasks (all, active, completed)
✅ Task counters
✅ Persistent storage with SQLite
✅ Error handling and logging
✅ CORS enabled for frontend communication

## Database

SQLite database is automatically created when the backend starts:
- **Location**: `backend/tasks.db`
- **Persistence**: Data persists between sessions
- **No external dependencies**: Everything runs locally

## Project Structure

```
to-do-list/
├── backend/
│   ├── venv/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env
│   ├── .gitignore
│   └── tasks.db (created on first run)
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── README.md
```

## Troubleshooting

### Backend won't start
- Check if port 3000 is available: `lsof -i :3000`
- Verify Python virtual environment is activated
- Check error logs in terminal

### Tasks not saving
- Ensure `tasks.db` file is writable in the `backend/` folder
- Check backend logs for database errors

### CORS errors
- Verify frontend is at `http://localhost:8000`
- Check `Flask-CORS` is installed

## Development

### Enable Debug Mode
- Backend debug logging is enabled by default
- Check console output for API requests and responses

### View Database
- Open `backend/tasks.db` with SQLite viewer or:
  ```bash
  sqlite3 backend/tasks.db
  sqlite> SELECT * FROM task;
  ```

### Hot Reload Frontend
- Any changes to `script.js` will be loaded on page refresh
- No build step required

## Next Steps

1. **Add authentication**: Implement user login/signup
2. **Add categories**: Organize tasks by categories
3. **Add due dates**: Track task deadlines
4. **Deploy**: Host on services like Heroku, PythonAnywhere, or custom server

## License

MIT

# To-Do List Backend

A Flask-based REST API for managing tasks.

## Setup

1. **Create a virtual environment:**
   ```bash
   python3 -m venv venv
   ```

2. **Activate the virtual environment:**
   ```bash
   # macOS/Linux
   source venv/bin/activate
   
   # Windows
   venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application:**
   ```bash
   python app.py
   ```

The API will be available at `http://localhost:3000`

## API Endpoints

- **GET `/api/tasks`** - Get all tasks
- **POST `/api/tasks`** - Create a new task
  - Body: `{"text": "Task description"}`
- **PUT `/api/tasks/<id>`** - Update a task
  - Body: `{"text": "Updated text", "completed": true}`
- **DELETE `/api/tasks/<id>`** - Delete a task
- **GET `/api/health`** - Health check

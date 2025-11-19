# 📝 Full-Stack Notes Application

<i>This project is a beginner-friendly full-stack Notes App built with React for the frontend, FastAPI for the backend, and PostgreSQL for the database. It allows users to create, read, update, and delete notes with a clean and simple UI.</i>

---

## 🌟 Features

- ➕ **Create Notes**: Add new notes with a title and content.  
- 📖 **Read Notes**: View all notes or a specific note by ID.  
- ✏️ **Update Notes**: Edit note details including title and content.  
- 🗑️ **Delete Notes**: Remove notes individually.  
- 🔄 **Full CRUD Functionality**: Complete backend API with clean architecture.  
- 🌐 **Frontend Integration**: React app communicates with FastAPI REST endpoints.  

---

## 📁 Project Structure

- 📂 **backend/database.py**: Configures PostgreSQL connection and SQLAlchemy session.  
- 📂 **backend/models.py**: Defines database models for notes.  
- 📂 **backend/schemas.py**: Pydantic schemas for validating request and response data.  
- 📂 **backend/crud.py**: Functions to create, read, update, and delete notes.  
- 📂 **backend/main.py**: FastAPI app with all routes and API endpoints.  
- 📂 **frontend/src/**: Contains React components, pages, and API integration using Axios.  
- 📂 **frontend/src/App.js**: Main React component handling note creation, update, deletion, and listing.  
- 💾 **requirements.txt**: Backend dependencies like FastAPI, SQLAlchemy, psycopg2.  
- 💾 **package.json**: Frontend dependencies including React and Axios.  

---

## ⚙️ Installation and Setup

### Backend

1. 📥 Clone the repository  
2. 📂 Navigate to the `backend` directory  
3. 🔧 Create a virtual environment and activate it:  
   ```bash
   python -m venv env
   source env/bin/activate  # Mac/Linux
   env\Scripts\activate     # Windows

# AI Learning Platform (CLG Complete)

A full-stack, AI-powered learning platform designed to help students master curriculum concepts through intelligent, auto-generated study modules. 

The system directly takes uploaded class notes and Previous Year Questions (PYQs) as PDFs, parses them via vector embeddings and RAG, and instantly generates custom study modules featuring video recommendations, summarized revision notes, and highly targeted MCQ speed challenges.

## ✨ Features
* **Intelligent PDF Parsing:** Drag and drop PDFs to extract text, chunk them, and save them logically.
* **Vector Semantic Search:** Analyzes your materials and retrieves perfectly tailored study contexts (powered by `ChromaDB` and `Sentence Transformers`).
* **Auto-generated Modules:** Uses `Gemini 2.5 Flash` to automatically generate syllabus topics, summaries, and quizzes synchronously.
* **Concept Speed Challenge:** A slick, fast-paced MCQ testing module hooked to dynamic AI models.
* **YouTube Integration:** Scrapes the best relevant video tutorial for each module topic.
* **Learning Analytics:** Detailed Recharts-powered graphs monitoring test accuracy, study hours, and mastery trends.
* **Study Assistant Chatbot:** Embedded conversational AI explicitly grounded over your specific module context.

## 🛠️ Tech Stack
* **Frontend:** React + Vite, Tailwind CSS, Recharts, React Router
* **Backend:** Python + FastAPI, SQLAlchemy (SQLite), Uvicorn, Pydantic
* **AI & Data:** Google Generative AI (`gemini-2.5-flash`), ChromaDB, Sentence-Transformers

---

## 🚀 Getting Started

### 1. Backend Setup

Ensure you have Python 3.10+ installed.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate your virtual environment:
   ```bash
   # Windows
   python -m venv .venv
   .\.venv\Scripts\activate
   
   # MacOS / Linux
   python -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure Environment Variables:
   Inside the **root** folder of your project (not the backend folder), create a `.env` file containing:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```
5. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   *The backend will be available at `http://127.0.0.1:8000`*

### 2. Frontend Setup

Ensure you have Node.js installed.

1. Navigate to the frontend directory:
   ```bash
   cd clh-ui
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The client will be running at `http://localhost:5173`*

---

## 🧹 Maintenance Scripts
If you want to clear your local database, wipe the vector store, purge uploaded PDFs, and start totally fresh for testing, you can execute the safe reset script!

From the active `.venv` terminal inside the `backend` folder:
```bash
python -m app.scripts.reset_system
```

This will clear `chroma_db`, `uploads`, and flush `app.db` back to its default state without risking system integrity.

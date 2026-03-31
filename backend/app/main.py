from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from .database import engine, Base

# Load environment variables
load_dotenv()

# Verify Gemini API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    print("✅ Gemini API Key Loaded")
else:
    print("⚠ Gemini API Key Missing")
from .routes import health, users, upload, search, chat, notes, quiz, video, modules, progress, analytics, predict, dev

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Learning Platform", version="0.1.0")

# CORS — allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router)
app.include_router(users.router)
app.include_router(upload.router)
app.include_router(search.router)
app.include_router(chat.router)
app.include_router(notes.router)
app.include_router(quiz.router)
app.include_router(video.router)
app.include_router(modules.router)
app.include_router(progress.router)
app.include_router(analytics.router)
app.include_router(predict.router)
app.include_router(dev.router)

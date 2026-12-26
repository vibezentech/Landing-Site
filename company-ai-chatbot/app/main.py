
from fastapi import FastAPI

from app.database import Base, engine
from app import models
from app.routers.documents import router as documents_router
from app.routers.chat import router as chat_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Company AI Chatbot",
    description="AI-powered company customer support chatbot",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(documents_router)
app.include_router(chat_router)


@app.get("/")
def home():
    return {
        "message": "Company AI Chatbot API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }

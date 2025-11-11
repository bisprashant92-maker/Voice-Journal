from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import transcribe, summarize, entries, insights, auth, storage
from app.workers.processing_worker import start_processing_worker
import os

app = FastAPI(title="VibeJournal API")

# Configure CORS with proper origins for development and production
origins = [
    "http://localhost:3000",
    "http://localhost:19006",
    "http://localhost:19000",
    "http://localhost:19001",
    "http://localhost:19002",
    "exp://localhost:19000",
    "exp://localhost:19001",
    "exp://localhost:19002",
]

# Add production origins if available
if os.getenv("PRODUCTION_ORIGINS"):
    origins.extend(os.getenv("PRODUCTION_ORIGINS").split(","))

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

# Include routers
app.include_router(auth.router, prefix="/api", tags=["auth"])
app.include_router(storage.router, prefix="/api", tags=["storage"])
app.include_router(transcribe.router, prefix="/api", tags=["transcribe"])
app.include_router(summarize.router, prefix="/api", tags=["summarize"])
app.include_router(entries.router, prefix="/api", tags=["entries"])
app.include_router(insights.router, prefix="/api", tags=["insights"])

@app.get("/")
async def root():
    return {"message": "Welcome to VibeJournal API"}

# Start the processing worker on application startup
@app.on_event("startup")
async def startup_event():
    # Start the processing worker
    start_processing_worker()
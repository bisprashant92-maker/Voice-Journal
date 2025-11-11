from pydantic import BaseModel
from typing import List, Optional, Dict, Union
from datetime import datetime

class MoodData(BaseModel):
    label: str  # positive, neutral, negative
    score: float

class EntrySummary(BaseModel):
    title: str
    tldr: str
    bullets: List[str]
    actions: Optional[List[str]] = None
    mood: MoodData
    tags: List[str]
    language: str

class TranscriptionRequest(BaseModel):
    user_id: str
    audio_url: str

class TranscriptionResponse(BaseModel):
    success: bool
    transcription: Optional[str] = None
    error: Optional[str] = None

class SummarizeRequest(BaseModel):
    user_id: str
    transcription: str

class SummarizeResponse(BaseModel):
    success: bool
    summary: Optional[EntrySummary] = None
    error: Optional[str] = None

class EntryCreate(BaseModel):
    user_id: str
    audio_url: str
    transcription: str
    summary: EntrySummary

class EntryResponse(BaseModel):
    id: str
    user_id: str
    audio_url: str
    transcription: str
    title: str
    tldr: str
    bullets: List[str]
    actions: Optional[List[str]] = None
    mood: MoodData
    tags: List[str]
    language: str
    created_at: datetime
    updated_at: datetime

class EntryFilter(BaseModel):
    user_id: str
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    mood: Optional[str] = None
    tags: Optional[List[str]] = None
    search_query: Optional[str] = None

class WeeklyInsightRequest(BaseModel):
    user_id: str
    start_date: datetime
    end_date: datetime

class WeeklyInsightResponse(BaseModel):
    success: bool
    themes: Optional[List[str]] = None
    mood_trend: Optional[Dict[str, float]] = None
    reflection_questions: Optional[List[str]] = None
    error: Optional[str] = None
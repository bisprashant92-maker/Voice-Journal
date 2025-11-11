from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.models.schemas import TranscriptionRequest, TranscriptionResponse
from app.services.transcription_service import transcribe_audio
from app.api.auth import get_current_user
import os
import tempfile

router = APIRouter()

@router.post("/transcribe", response_model=TranscriptionResponse)
async def transcribe_audio_endpoint(file: UploadFile = File(...), user=Depends(get_current_user)):
    """
    Endpoint to transcribe audio files using either on-device Speech API or Whisper
    """
    try:
        # Create a temporary file to store the uploaded audio
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp_audio:
            temp_audio.write(await file.read())
            temp_audio_path = temp_audio.name
        
        # Process the audio file for transcription
        transcription = await transcribe_audio(temp_audio_path)
        
        # Clean up the temporary file
        os.unlink(temp_audio_path)
        
        return TranscriptionResponse(
            success=True,
            transcription=transcription
        )
    except Exception as e:
        return TranscriptionResponse(
            success=False,
            error=str(e)
        )
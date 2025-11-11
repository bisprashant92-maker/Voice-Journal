import os
import whisper
from dotenv import load_dotenv
import tempfile

# Load environment variables
load_dotenv()

# Get the Whisper model from environment variables
WHISPER_MODEL = os.getenv("WHISPER_MODEL", "base")

# Initialize the Whisper model
model = None

async def get_model():
    """
    Lazy loading of the Whisper model to save resources
    """
    global model
    if model is None:
        model = whisper.load_model(WHISPER_MODEL)
    return model

async def transcribe_audio(audio_path):
    """
    Transcribe audio using Whisper
    
    Args:
        audio_path: Path to the audio file
        
    Returns:
        str: Transcribed text
    """
    try:
        # Get the model
        model = await get_model()
        
        # Transcribe the audio
        result = model.transcribe(audio_path)
        
        return result["text"]
    except Exception as e:
        print(f"Error transcribing audio: {str(e)}")
        raise Exception(f"Failed to transcribe audio: {str(e)}")
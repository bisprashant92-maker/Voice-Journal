import asyncio
import json
import os
from typing import Dict, Any, Optional
import logging
from app.services.database_service import get_supabase_client
from app.services.transcribe_service import transcribe_audio
from app.services.gemini_service import summarize_transcription

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def process_entry(entry_id: str, user_id: str, audio_path: str) -> Dict[str, Any]:
    """
    Process an entry by transcribing audio and generating a summary
    
    Args:
        entry_id: The ID of the entry to process
        user_id: The ID of the user who owns the entry
        audio_path: The path to the audio file in Supabase storage
    
    Returns:
        Dict containing the processed data
    """
    try:
        logger.info(f"Processing entry {entry_id} for user {user_id}")
        
        # Get Supabase client
        client = get_supabase_client()
        
        # Update entry status to processing
        client.table("entries").update({"status": "processing"}).eq("id", entry_id).execute()
        
        # Download audio file from storage
        bucket_name = os.getenv("STORAGE_BUCKET_AUDIO", "audio")
        audio_data = client.storage.from_(bucket_name).download(audio_path)
        
        if not audio_data:
            raise Exception(f"Failed to download audio file: {audio_path}")
        
        # Save to temporary file
        temp_file_path = f"/tmp/{os.path.basename(audio_path)}"
        with open(temp_file_path, "wb") as f:
            f.write(audio_data)
        
        # Transcribe audio
        transcription, language = await transcribe_audio(temp_file_path)
        
        # Store transcription in database
        transcript_data = {
            "entry_id": entry_id,
            "user_id": user_id,
            "content": transcription,
            "language": language
        }
        
        transcript_result = client.table("transcripts").insert(transcript_data).execute()
        transcript_id = transcript_result.data[0]["id"]
        
        # Generate summary using Gemini
        summary = await summarize_transcription(transcription)
        
        # Validate summary JSON structure
        validate_summary_structure(summary)
        
        # Store summary in database
        summary_data = {
            "entry_id": entry_id,
            "user_id": user_id,
            "transcript_id": transcript_id,
            "title": summary.get("title", "Untitled Entry"),
            "tldr": summary.get("tldr", ""),
            "bullets": json.dumps(summary.get("bullets", [])),
            "actions": json.dumps(summary.get("actions", [])),
            "mood": json.dumps(summary.get("mood", {"label": "neutral", "score": 0.5})),
            "tags": json.dumps(summary.get("tags", [])),
            "language": summary.get("language", language)
        }
        
        summary_result = client.table("summaries").insert(summary_data).execute()
        
        # Update entry with completed status and summary info
        client.table("entries").update({
            "status": "completed",
            "title": summary.get("title", "Untitled Entry"),
            "summary_id": summary_result.data[0]["id"],
            "transcript_id": transcript_id
        }).eq("id", entry_id).execute()
        
        # Clean up temporary file
        os.remove(temp_file_path)
        
        logger.info(f"Successfully processed entry {entry_id}")
        
        return {
            "entry_id": entry_id,
            "transcript_id": transcript_id,
            "summary_id": summary_result.data[0]["id"],
            "status": "completed"
        }
        
    except Exception as e:
        logger.error(f"Error processing entry {entry_id}: {str(e)}")
        
        # Update entry with error status
        try:
            client = get_supabase_client()
            client.table("entries").update({
                "status": "error",
                "error_message": str(e)[:255]  # Limit error message length
            }).eq("id", entry_id).execute()
        except Exception as update_error:
            logger.error(f"Failed to update entry status: {str(update_error)}")
        
        # Re-raise the exception
        raise

def validate_summary_structure(summary: Dict[str, Any]) -> None:
    """
    Validate the structure of the summary JSON
    
    Args:
        summary: The summary JSON to validate
    
    Raises:
        ValueError: If the summary structure is invalid
    """
    required_fields = ["title", "tldr", "bullets", "actions", "mood", "tags", "language"]
    
    for field in required_fields:
        if field not in summary:
            raise ValueError(f"Summary missing required field: {field}")
    
    # Validate mood structure
    mood = summary.get("mood", {})
    if not isinstance(mood, dict) or "label" not in mood or "score" not in mood:
        raise ValueError("Invalid mood structure in summary")
    
    # Validate arrays
    for array_field in ["bullets", "actions", "tags"]:
        if not isinstance(summary.get(array_field, []), list):
            raise ValueError(f"Invalid {array_field} structure in summary")

async def process_entry_queue():
    """
    Process entries in the queue
    This function should be run in a background task
    """
    while True:
        try:
            client = get_supabase_client()
            
            # Get entries with pending status
            result = client.table("entries").select("*").eq("status", "pending").limit(5).execute()
            
            if not result.data:
                # No pending entries, wait before checking again
                await asyncio.sleep(10)
                continue
            
            # Process each entry
            for entry in result.data:
                try:
                    await process_entry(
                        entry_id=entry["id"],
                        user_id=entry["user_id"],
                        audio_path=entry["audio_path"]
                    )
                except Exception as e:
                    logger.error(f"Failed to process entry {entry['id']}: {str(e)}")
                    # Continue with next entry
            
        except Exception as e:
            logger.error(f"Error in process_entry_queue: {str(e)}")
            await asyncio.sleep(30)  # Wait longer on error

# Function to start the worker
def start_processing_worker():
    """
    Start the processing worker as a background task
    """
    loop = asyncio.get_event_loop()
    task = loop.create_task(process_entry_queue())
    return task
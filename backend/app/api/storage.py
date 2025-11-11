from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import os
from app.services.database_service import get_supabase_client
from app.api.auth import get_current_user

router = APIRouter()

class SignedUrlRequest(BaseModel):
    file_name: str
    content_type: str
    bucket_name: str = "audio"  # Default to audio bucket

@router.post("/signed-upload")
async def get_signed_upload_url(request: SignedUrlRequest, user = Depends(get_current_user)):
    """
    Generate a signed URL for direct uploads to Supabase Storage
    """
    try:
        client = get_supabase_client()
        user_id = user.id
        
        # Validate bucket name
        valid_buckets = [
            os.getenv("STORAGE_BUCKET_AUDIO", "audio"),
            os.getenv("STORAGE_BUCKET_EXPORTS", "exports")
        ]
        
        if request.bucket_name not in valid_buckets:
            raise HTTPException(status_code=400, detail=f"Invalid bucket name. Must be one of: {', '.join(valid_buckets)}")
        
        # Generate a unique file path with user ID to ensure isolation
        file_path = f"{user_id}/{request.file_name}"
        
        # Get signed URL
        signed_url = client.storage.from_(request.bucket_name).create_signed_upload_url(
            file_path, 
            content_type=request.content_type
        )
        
        # Return the signed URL and the file path
        return {
            "signed_url": signed_url.signed_url,
            "file_path": file_path,
            "full_path": f"{request.bucket_name}/{file_path}"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate signed URL: {str(e)}")
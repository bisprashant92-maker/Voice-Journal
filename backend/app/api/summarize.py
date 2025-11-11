from fastapi import APIRouter, HTTPException, Depends
from app.models.schemas import SummarizeRequest, SummarizeResponse
from app.services.gemini_service import summarize_transcription
from app.api.auth import get_current_user

router = APIRouter()

@router.post("/summarize", response_model=SummarizeResponse)
async def summarize_endpoint(request: SummarizeRequest, user=Depends(get_current_user)):
    """
    Endpoint to summarize transcriptions using Gemini API
    """
    try:
        summary = await summarize_transcription(request.transcription)
        return SummarizeResponse(
            success=True,
            summary=summary
        )
    except Exception as e:
        return SummarizeResponse(
            success=False,
            error=str(e)
        )
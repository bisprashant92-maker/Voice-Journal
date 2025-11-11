from fastapi import APIRouter, Depends, HTTPException, status
from datetime import datetime, timedelta
from app.models.schemas import WeeklyInsightRequest, WeeklyInsightResponse
from app.services.database_service import get_weekly_entries
from app.services.gemini_service import generate_weekly_insights
from app.api.auth import get_current_user

router = APIRouter(
    prefix="/insights",
    tags=["insights"]
)

@router.post("/weekly", response_model=WeeklyInsightResponse)
async def get_weekly_insights(request: WeeklyInsightRequest, user=Depends(get_current_user)):
    """
    Generate insights from the past week's journal entries
    """
    try:
        # Get entries for the specified week
        entries = await get_weekly_entries(
            user_id=user.id,
            start_date=request.start_date,
            end_date=request.end_date
        )
        
        # If no entries found, return an appropriate response
        if not entries:
            return WeeklyInsightResponse(
                themes=[],
                mood_trend={},
                reflection_questions=["Consider journaling more frequently to get personalized insights."]
            )
        
        # Generate insights using the Gemini service
        insights = await generate_weekly_insights(entries)
        
        # Return the insights
        return WeeklyInsightResponse(
            themes=insights["themes"],
            mood_trend=insights["mood_trend"],
            reflection_questions=insights["reflection_questions"]
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate insights: {str(e)}"
        )

@router.get("/prompts")
async def get_daily_prompts(user=Depends(get_current_user)):
    """
    Get daily journal prompts
    """
    # These could be stored in a database and rotated, but for simplicity we'll hardcode some prompts
    prompts = [
        "What energized you today?",
        "What are you grateful for today?",
        "What challenged you today and how did you respond?",
        "What's something new you learned today?",
        "How did you take care of yourself today?",
        "What's something that made you smile today?",
        "What's one thing you'd like to improve tomorrow?",
        "What was the most meaningful conversation you had today?",
        "What are you looking forward to tomorrow?",
        "How did you grow today?"
    ]
    
    # Get today's date to select a prompt (simple rotation based on day of year)
    today = datetime.now()
    day_of_year = today.timetuple().tm_yday
    prompt_index = day_of_year % len(prompts)
    
    return {"prompt": prompts[prompt_index]}
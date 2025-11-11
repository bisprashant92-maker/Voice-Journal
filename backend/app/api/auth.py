from fastapi import APIRouter, HTTPException, Depends, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional
from app.services.database_service import get_supabase_client

router = APIRouter()
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Get the current user from the Authorization header token
    This function validates the Supabase token and returns the user
    """
    try:
        token = credentials.credentials
        client = get_supabase_client()
        
        # Use get_user instead of set_session for validation
        response = client.auth.get_user(token)
        
        if not response or not response.user:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        
        return response.user
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid authentication credentials: {str(e)}")

@router.get("/user")
async def get_user(user = Depends(get_current_user)):
    """
    Get the current authenticated user
    """
    return {"user_id": user.id, "email": user.email}
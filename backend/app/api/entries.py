from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Optional
from app.models.schemas import EntryCreate, EntryResponse, EntryFilter
from app.services.database_service import create_entry, get_entries, get_entry, update_entry, delete_entry
from app.api.auth import get_current_user

router = APIRouter(
    prefix="/entries",
    tags=["entries"]
)

@router.post("/", response_model=EntryResponse, status_code=status.HTTP_201_CREATED)
async def create_journal_entry(entry: EntryCreate, user=Depends(get_current_user)):
    """
    Create a new journal entry
    """
    try:
        return await create_entry(entry, user.id)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/", response_model=List[EntryResponse])
async def get_journal_entries(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    mood: Optional[str] = None,
    tags: Optional[List[str]] = None,
    current_user=Depends(get_current_user)
):
    """
    Get journal entries with optional filtering
    """
    try:
        filter_params = EntryFilter(
            start_date=start_date,
            end_date=end_date,
            mood=mood,
            tags=tags
        )
        return await get_entries(current_user.id, filter_params)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/{entry_id}", response_model=EntryResponse)
async def get_journal_entry(entry_id: str, current_user=Depends(get_current_user)):
    """
    Get a specific journal entry by ID
    """
    try:
        entry = await get_entry(entry_id, current_user.id)
        if not entry:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Entry with ID {entry_id} not found"
            )
        return entry
    except Exception as e:
        if "not found" in str(e):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=str(e)
            )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.put("/{entry_id}", response_model=EntryResponse)
async def update_journal_entry(entry_id: str, entry_data: dict, current_user=Depends(get_current_user)):
    """
    Update a journal entry
    """
    try:
        updated_entry = await update_entry(entry_id, entry_data, current_user.id)
        if not updated_entry:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Entry with ID {entry_id} not found"
            )
        return updated_entry
    except Exception as e:
        if "not found" in str(e):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=str(e)
            )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_journal_entry(entry_id: str, current_user=Depends(get_current_user)):
    """
    Delete a journal entry
    """
    try:
        success = await delete_entry(entry_id, current_user.id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Entry with ID {entry_id} not found"
            )
        return None
    except Exception as e:
        if "not found" in str(e):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=str(e)
            )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
import os
from dotenv import load_dotenv
from supabase import create_client, Client
from app.models.schemas import EntryCreate, EntryResponse, EntryFilter

# Load environment variables
load_dotenv()

# Get Supabase credentials from environment variables
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_KEY")

# Initialize Supabase client
supabase: Client = None

def get_supabase_client():
    """
    Get or initialize the Supabase client
    """
    global supabase
    if supabase is None:
        supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
    return supabase

async def create_entry(entry: EntryCreate, user_id: str):
    """
    Create a new journal entry in the database
    
    Args:
        entry: The entry data to create
        user_id: The ID of the user creating the entry
        
    Returns:
        EntryResponse: The created entry
    """
    try:
        client = get_supabase_client()
        
        # Prepare the entry data
        entry_data = entry.dict()
        entry_data["user_id"] = user_id
        
        # Insert the entry into the database
        response = client.table("entries").insert(entry_data).execute()
        
        # Return the created entry
        created_entry = response.data[0]
        return EntryResponse(**created_entry)
    except Exception as e:
        print(f"Error creating entry: {str(e)}")
        raise Exception(f"Failed to create entry: {str(e)}")

async def get_entries(user_id: str, filter_params: EntryFilter = None):
    """
    Get journal entries for a user with optional filtering
    
    Args:
        user_id: The ID of the user
        filter_params: Optional filter parameters
        
    Returns:
        list: List of journal entries
    """
    try:
        client = get_supabase_client()
        
        # Start with the base query
        query = client.table("entries").select("*").eq("user_id", user_id)
        
        # Apply filters if provided
        if filter_params:
            if filter_params.start_date:
                query = query.gte("created_at", filter_params.start_date)
            if filter_params.end_date:
                query = query.lte("created_at", filter_params.end_date)
            if filter_params.mood:
                query = query.eq("mood->>label", filter_params.mood)
            if filter_params.tags and len(filter_params.tags) > 0:
                # Filter by tags (this is a simplification, actual implementation depends on how tags are stored)
                for tag in filter_params.tags:
                    query = query.contains("tags", [tag])
        
        # Order by created_at in descending order (newest first)
        query = query.order("created_at", desc=True)
        
        # Execute the query
        response = query.execute()
        
        # Convert the results to EntryResponse objects
        entries = [EntryResponse(**entry) for entry in response.data]
        return entries
    except Exception as e:
        print(f"Error getting entries: {str(e)}")
        raise Exception(f"Failed to get entries: {str(e)}")

async def get_entry(entry_id: str, user_id: str):
    """
    Get a specific journal entry
    
    Args:
        entry_id: The ID of the entry to get
        user_id: The ID of the user
        
    Returns:
        EntryResponse: The requested entry
    """
    try:
        client = get_supabase_client()
        
        # Query the database for the entry
        response = client.table("entries").select("*").eq("id", entry_id).eq("user_id", user_id).execute()
        
        # Check if the entry exists
        if not response.data:
            raise Exception(f"Entry with ID {entry_id} not found")
        
        # Return the entry
        return EntryResponse(**response.data[0])
    except Exception as e:
        print(f"Error getting entry: {str(e)}")
        raise Exception(f"Failed to get entry: {str(e)}")

async def update_entry(entry_id: str, entry_data: dict, user_id: str):
    """
    Update a journal entry
    
    Args:
        entry_id: The ID of the entry to update
        entry_data: The updated entry data
        user_id: The ID of the user
        
    Returns:
        EntryResponse: The updated entry
    """
    try:
        client = get_supabase_client()
        
        # Update the entry in the database
        response = client.table("entries").update(entry_data).eq("id", entry_id).eq("user_id", user_id).execute()
        
        # Check if the entry exists
        if not response.data:
            raise Exception(f"Entry with ID {entry_id} not found")
        
        # Return the updated entry
        return EntryResponse(**response.data[0])
    except Exception as e:
        print(f"Error updating entry: {str(e)}")
        raise Exception(f"Failed to update entry: {str(e)}")

async def delete_entry(entry_id: str, user_id: str):
    """
    Delete a journal entry
    
    Args:
        entry_id: The ID of the entry to delete
        user_id: The ID of the user
        
    Returns:
        bool: True if the entry was deleted successfully
    """
    try:
        client = get_supabase_client()
        
        # Delete the entry from the database
        response = client.table("entries").delete().eq("id", entry_id).eq("user_id", user_id).execute()
        
        # Check if the entry exists
        if not response.data:
            raise Exception(f"Entry with ID {entry_id} not found")
        
        return True
    except Exception as e:
        print(f"Error deleting entry: {str(e)}")
        raise Exception(f"Failed to delete entry: {str(e)}")

async def get_weekly_entries(user_id: str, start_date: str, end_date: str):
    """
    Get journal entries for a specific week
    
    Args:
        user_id: The ID of the user
        start_date: The start date of the week
        end_date: The end date of the week
        
    Returns:
        list: List of journal entries for the week
    """
    try:
        client = get_supabase_client()
        
        # Query the database for entries within the date range
        response = client.table("entries") \
            .select("*") \
            .eq("user_id", user_id) \
            .gte("created_at", start_date) \
            .lte("created_at", end_date) \
            .order("created_at", desc=False) \
            .execute()
        
        # Convert the results to EntryResponse objects
        entries = [EntryResponse(**entry) for entry in response.data]
        return entries
    except Exception as e:
        print(f"Error getting weekly entries: {str(e)}")
        raise Exception(f"Failed to get weekly entries: {str(e)}")
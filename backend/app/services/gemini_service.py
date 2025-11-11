import os
import json
import google.generativeai as genai
from dotenv import load_dotenv
from app.models.schemas import EntrySummary, MoodData

# Load environment variables
load_dotenv()

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyDdbvWvsEzE_POyV0IaTl0zml7w7ixObyk")
genai.configure(api_key=GEMINI_API_KEY)

# Set up the model
model = genai.GenerativeModel('gemini-1.5-pro')

async def summarize_transcription(transcription):
    """
    Use Gemini API to summarize a transcription
    
    Args:
        transcription: The transcribed text to summarize
        
    Returns:
        EntrySummary: Structured summary of the transcription
    """
    try:
        # Create the prompt for Gemini
        prompt = f"""
        You are an AI assistant that helps users summarize their voice journal entries.
        Please analyze the following transcription and provide a structured summary.
        
        Transcription:
        {transcription}
        
        Please provide a response in the following JSON format:
        {{
            "title": "A concise, catchy title that captures the essence of the entry",
            "tldr": "A 1-2 sentence summary of the key point",
            "bullets": ["3-5 key points or insights from the entry"],
            "actions": ["Any action items or follow-ups mentioned (if any)"],
            "mood": {{"label": "positive|neutral|negative", "score": 0.0-1.0}},
            "tags": ["3-5 relevant tags or themes"],
            "language": "The language the entry was in"
        }}
        
        Ensure the response is valid JSON.
        """
        
        # Generate the response from Gemini
        response = model.generate_content(prompt)
        
        # Extract the JSON from the response
        response_text = response.text
        
        # Clean up the response to extract just the JSON part
        if "```json" in response_text:
            json_str = response_text.split("```json")[1].split("```")[0].strip()
        elif "```" in response_text:
            json_str = response_text.split("```")[1].strip()
        else:
            json_str = response_text.strip()
        
        # Parse the JSON
        summary_data = json.loads(json_str)
        
        # Create and return the EntrySummary object
        mood_data = MoodData(
            label=summary_data["mood"]["label"],
            score=summary_data["mood"]["score"]
        )
        
        return EntrySummary(
            title=summary_data["title"],
            tldr=summary_data["tldr"],
            bullets=summary_data["bullets"],
            actions=summary_data.get("actions", []),
            mood=mood_data,
            tags=summary_data["tags"],
            language=summary_data["language"]
        )
    except Exception as e:
        print(f"Error summarizing transcription: {str(e)}")
        raise Exception(f"Failed to summarize transcription: {str(e)}")

async def generate_weekly_insights(entries):
    """
    Generate weekly insights based on multiple journal entries
    
    Args:
        entries: List of journal entries from the past week
        
    Returns:
        dict: Weekly insights including themes, mood trends, and reflection questions
    """
    try:
        # Prepare the entries for the prompt
        entries_text = ""
        for i, entry in enumerate(entries):
            entries_text += f"Entry {i+1}:\n"
            entries_text += f"Title: {entry.title}\n"
            entries_text += f"Summary: {entry.tldr}\n"
            entries_text += f"Mood: {entry.mood.label} ({entry.mood.score})\n"
            entries_text += f"Tags: {', '.join(entry.tags)}\n\n"
        
        # Create the prompt for Gemini
        prompt = f"""
        You are an AI assistant that helps users gain insights from their journal entries.
        Please analyze the following journal entries from the past week and provide insights.
        
        {entries_text}
        
        Please provide a response in the following JSON format:
        {{
            "themes": ["3-5 recurring themes or patterns across entries"],
            "mood_trend": {{"day1": 0.7, "day2": 0.8, ...}},
            "reflection_questions": ["3 thoughtful questions for the user to reflect on based on their entries"]
        }}
        
        Ensure the response is valid JSON.
        """
        
        # Generate the response from Gemini
        response = model.generate_content(prompt)
        
        # Extract the JSON from the response
        response_text = response.text
        
        # Clean up the response to extract just the JSON part
        if "```json" in response_text:
            json_str = response_text.split("```json")[1].split("```")[0].strip()
        elif "```" in response_text:
            json_str = response_text.split("```")[1].strip()
        else:
            json_str = response_text.strip()
        
        # Parse and return the JSON
        return json.loads(json_str)
    except Exception as e:
        print(f"Error generating weekly insights: {str(e)}")
        raise Exception(f"Failed to generate weekly insights: {str(e)}")
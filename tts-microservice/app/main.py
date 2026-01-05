from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
import os
from pydantic import BaseModel
from app.tts_logic import generate_tts_and_upload
import logging
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI()

# Ensure local_uploads directory exists
os.makedirs("local_uploads", exist_ok=True)

# Config file path in the persistent volume
CONFIG_FILE = os.path.join("local_uploads", ".env")

# Load existing config if available
if os.path.exists(CONFIG_FILE):
    load_dotenv(CONFIG_FILE)
    logger.info("Loaded configuration from persistent volume.")

# Mount the local_uploads directory to serve static files
app.mount("/static", StaticFiles(directory="local_uploads"), name="static")

class TTSRequest(BaseModel):
    userId: str
    topic: str
    chunks: int = 3

class SetupRequest(BaseModel):
    apiKey: str

@app.get("/")
async def root():
    return {"message": "Welcome to the TTS API- Generate audio lectures from text"}

@app.get("/config/check")
async def check_config():
    """Check if the API key is configured."""
    api_key = os.getenv("GEMINI_API_KEY")
    return {"configured": bool(api_key), "apiKey": api_key if api_key else ""}

@app.post("/config/setup")
async def setup_config(req: SetupRequest):
    """Save the API key to a persistent .env file and update runtime env."""
    try:
        # Update runtime environment
        os.environ["GEMINI_API_KEY"] = req.apiKey
        
        # Save to persistent file
        with open(CONFIG_FILE, "w") as f:
            f.write(f"GEMINI_API_KEY={req.apiKey}\n")
            
        return {"success": True, "message": "API Key saved successfully."}
    except Exception as e:
        logger.error(f"Failed to save config: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save configuration")

@app.post("/generate-audio")
async def generate_audio(req: TTSRequest):
    try:
        logger.info(f"Processing TTS request for user: {req.userId}, topic: {req.topic}, chunks: {req.chunks}")
        result = await generate_tts_and_upload(req.userId, req.topic, req.chunks)
        logger.info(f"Successfully generated audio for user: {req.userId}")
        return result
    except Exception as e:
        error_message = str(e)
        logger.error(f"TTS generation failed for user {req.userId}: {error_message}")
        
        # Handle specific API key errors
        if "API key not valid" in error_message or "INVALID_ARGUMENT" in error_message:
            logger.error("❌ Invalid Google Gemini API key detected")
            raise HTTPException(
                status_code=503, 
                detail="Service temporarily unavailable. Please contact support if the issue persists."
            )
        
        # Handle quota/rate limit errors
        elif "quota" in error_message.lower() or "rate limit" in error_message.lower():
            logger.error("❌ API quota or rate limit exceeded")
            raise HTTPException(
                status_code=429, 
                detail="Service is currently experiencing high demand. Please try again in a few minutes."
            )
        
        # Handle network/connection errors
        elif "connection" in error_message.lower() or "timeout" in error_message.lower():
            logger.error("❌ Network connectivity issue")
            raise HTTPException(
                status_code=503, 
                detail="Service temporarily unavailable due to connectivity issues. Please try again later."
            )
        
        # Handle validation errors (bad input)
        elif "validation" in error_message.lower() or "invalid" in error_message.lower():
            logger.error(f"❌ Validation error: {error_message}")
            raise HTTPException(
                status_code=400, 
                detail="Invalid request parameters. Please check your input and try again."
            )
        
        # Generic error for unknown issues
        else:
            logger.error(f"❌ Unexpected error: {error_message}")
            raise HTTPException(
                status_code=500, 
                detail="An unexpected error occurred. Please try again or contact support if the issue persists."
            )

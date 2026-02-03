from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from app.core.scheduler import start_autonomous_loop
from app.services.action import ActionService
action_service = ActionService()
import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="AUCIS Autonomous System", version="1.0.0")

# CORS setup for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Gemini Configuration ---
# NOTE: User needs to set GEMINI_API_KEY environment variable
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")

if GEMINI_API_KEY and "paste_your_key" not in GEMINI_API_KEY and "YOUR_API_KEY" not in GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-1.5-flash')
else:
    print("WARNING: GEMINI_API_KEY not found. Vision features will mock responses.")
    model = None

@app.on_event("startup")
async def startup_event():
    # Start the autonomous loop in the background
    asyncio.create_task(start_autonomous_loop())

@app.get("/")
def read_root():
    return {"system": "AUCIS", "status": "operational", "mode": "autonomous"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

from app.core.agent_memory import agent_memory

@app.get("/agent/activity")
async def get_agent_activity():
    """Get the live stream of agent thoughts/actions."""
    return {"logs": agent_memory.get_logs()}

@app.get("/dispatch/jobs")
async def get_dispatch_jobs():
    """Get active jobs (both autonomous and manual)."""
    return {"jobs": action_service.get_active_jobs()}

@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)):
    """
    Analyzes an uploaded image (CCTV frame or manual upload) using Gemini Vision.
    Returns structured JSON about garbage/debris detection.
    """
    if not model:
        # Fallback Mock Response if API Key is missing
        await asyncio.sleep(1.5) # Simulate processing time
        
        mock_types = [
            {"type": "garbage_pile", "ans": "Detected huge pile of organic waste.", "sev": "high"},
            {"type": "pothole", "ans": "Identified dangerous road surface damage.", "sev": "medium"},
            {"type": "construction_debris", "ans": "Construction material obstruction detected.", "sev": "low"},
            {"type": "overflowing_bin", "ans": "Public dustbin capacity exceeded.", "sev": "medium"}
        ]
        import random
        selection = random.choice(mock_types)
        
        return {
            "detected": True,
            "items": [{"type": selection["type"], "confidence": round(random.uniform(0.8, 0.99), 2), "location": "Simulated Zone 4"}],
            "severity": selection["sev"],
            "analysis": f"Mock AI: {selection['ans']} (API Key Missing)"
        }

    try:
        content = await file.read()
        
        prompt = """
        Analyze this image for urban cleanliness issues.
        Identify specific items: Garbage piles, Construction debris, Overflowing dustbins, Potholes.
        
        Return ONLY a raw JSON object (no markdown, no backticks) with this structure:
        {
          "detected": boolean,
          "items": [
            {"type": "string", "confidence": float, "location": "string description"}
          ],
          "severity": "high" | "medium" | "low" | "clean",
          "analysis": "Short 1-sentence summary of what is seen."
        }
        """
        
        response = model.generate_content([
            {'mime_type': file.content_type, 'data': content},
            prompt
        ])
        
        # Clean response text in case Gemini adds backticks
        text = response.text.replace("```json", "").replace("```", "").strip()
        data = json.loads(text)

        # LINK TO AGENT SYSTEM: If garbage detected, trigger dispatch
        if data.get("detected", False):
             # Log detection
             agent_memory.add_log("SENSE", "Manual Image Upload Processed", f"Detected: {data.get('items', [{}])[0].get('type', 'Unknown')}")
             
             # Create Dispatch Job
             location_str = "Manual Upload Zone (Geo-Tagged)" # In real app, would come from metadata
             action_service.create_manual_job(
                 job_type=data.get('items', [{}])[0].get('type', 'General Waste'),
                 location=location_str,
                 severity=data.get("severity", "medium")
             )

        return data

    except Exception as e:
        print(f"Gemini Analysis Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

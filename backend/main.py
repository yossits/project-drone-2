"""
קובץ ראשי של האפליקציה - FastAPI
מכיל את יצירת אובייקט FastAPI הראשי וחיבור ה-routers
"""

from fastapi import FastAPI
from app.api.router import api_router

# יצירת אובייקט FastAPI ראשי
app = FastAPI(
    title="Project Drone #2",
    description="Drone Control System Backend",
    version="1.0.0",
)

# הוספת router ראשי
app.include_router(api_router)


@app.get("/api/health")
async def health_check():
    """
    בדיקת בריאות המערכת
    """
    return {"status": "ok"}

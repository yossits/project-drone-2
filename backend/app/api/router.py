"""
Router ראשי של ה-API
מכיל את כל ה-endpoints הראשיים של המערכת
"""

from fastapi import APIRouter

# יצירת router ראשי
api_router = APIRouter(prefix="/api", tags=["api"])


@api_router.get("/status")
async def get_status():
    """
    בדיקת סטטוס המערכת
    """
    return {"status": "running"}

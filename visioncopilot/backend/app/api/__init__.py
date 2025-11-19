from fastapi import APIRouter

# Import routers from individual modules inside this package
from . import vision_ai, captioning, ocr, face_analysis, document_ai, health

# Create a global API router to bundle all feature routes
router = APIRouter()

# Register each feature module
router.include_router(vision_ai.router)
router.include_router(captioning.router)
router.include_router(ocr.router)
router.include_router(face_analysis.router)
router.include_router(document_ai.router)
router.include_router(health.router)

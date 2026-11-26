from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import time

from app.core.config import settings
from app.utils.logger import logger
from app.api.v1.air_quality import router as air_quality_router
from app.api.v1.assistant import router as assistant_router
from app.api.v1.recommendations import router as recommendations_router
from app.api.v1.indoor import router as indoor_router
from app.api.v1.sustainability import router as sustainability_router
from app.api.v1.community import router as community_router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Intelligent AI-powered environmental assistant helping families and communities navigate severe winter smog and urban air pollution."
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Timing & Logging Middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    try:
        response = await call_next(request)
        process_time = time.time() - start_time
        response.headers["X-Process-Time"] = f"{process_time:.4f}s"
        return response
    except Exception as exc:
        logger.error(f"Unhandled exception during request {request.method} {request.url.path}: {exc}")
        return JSONResponse(
            status_code=500,
            content={"detail": "An internal server error occurred. Please try again."}
        )

# Register API v1 Routers
api_v1_prefix = "/api/v1"
app.include_router(air_quality_router, prefix=api_v1_prefix)
app.include_router(assistant_router, prefix=api_v1_prefix)
app.include_router(recommendations_router, prefix=api_v1_prefix)
app.include_router(indoor_router, prefix=api_v1_prefix)
app.include_router(sustainability_router, prefix=api_v1_prefix)
app.include_router(community_router, prefix=api_v1_prefix)

@app.get("/health", tags=["System"])
async def health_check():
    """Health check endpoint for container and deployment orchestrators."""
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
        "gemini_configured": bool(settings.GEMINI_API_KEY and settings.GEMINI_API_KEY != "your_gemini_api_key_here")
    }

@app.get("/", tags=["System"])
async def root():
    return {
        "message": "Welcome to Urban Air Quality Assistant API",
        "docs_url": "/docs",
        "health_check": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=True)


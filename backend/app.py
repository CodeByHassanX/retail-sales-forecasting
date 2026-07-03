from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging

from routers import health, predict, upload, history

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Retail Sales Forecasting API",
    description="API for forecasting retail sales using XGBoost",
    version="1.0.0"
)

# CORS configuration
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "*" # In production, restrict this
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, tags=["Health"])
app.include_router(predict.router, tags=["Prediction"])
app.include_router(upload.router, tags=["Upload"])
app.include_router(history.router, tags=["History"])

logger.info("Application startup complete. Routers included.")

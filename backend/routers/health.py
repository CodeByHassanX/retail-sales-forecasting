from fastapi import APIRouter
from services.model_service import model_service

router = APIRouter()

@router.get("/")
def read_root():
    return {"message": "Welcome to the Retail Sales Forecasting API"}

@router.get("/health")
def health_check():
    return {"status": "healthy"}

@router.get("/model-info")
def model_info():
    return {
        "model_name": "XGBoost Regressor",
        "version": "1.0",
        "features": model_service.feature_columns,
        "feature_importance": model_service.get_feature_importance()
    }

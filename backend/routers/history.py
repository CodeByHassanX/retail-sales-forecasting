from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, PredictionLog

router = APIRouter()

@router.get("/history")
def get_prediction_history(limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(PredictionLog).order_by(PredictionLog.timestamp.desc()).limit(limit).all()
    return logs

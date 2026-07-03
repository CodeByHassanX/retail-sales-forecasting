from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from schemas.prediction import PredictionRequest, PredictionResponse, BatchPredictionRequest, BatchPredictionResponse
from services.model_service import model_service
from database import get_db, PredictionLog

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
def predict_single(request: PredictionRequest, db: Session = Depends(get_db)):
    try:
        req_dict = request.model_dump()
        prediction = model_service.predict(req_dict)
        
        # Log to DB
        log_entry = PredictionLog(
            prediction_type="single",
            store_id=req_dict.get("Store"),
            customers=req_dict.get("Customers"),
            predicted_sales=prediction
        )
        db.add(log_entry)
        db.commit()

        return PredictionResponse(prediction=prediction, status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict-batch", response_model=BatchPredictionResponse)
def predict_batch(request: BatchPredictionRequest, db: Session = Depends(get_db)):
    try:
        predictions = model_service.predict_batch([record.model_dump() for record in request.records])
        
        # Log to DB
        log_entry = PredictionLog(
            prediction_type="batch",
            batch_count=len(predictions),
            predicted_sales=sum(predictions)/len(predictions) if predictions else 0
        )
        db.add(log_entry)
        db.commit()

        return BatchPredictionResponse(predictions=predictions, status="success")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

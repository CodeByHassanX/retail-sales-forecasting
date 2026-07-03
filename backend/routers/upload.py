from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
import aiofiles
import os
import uuid
from services.model_service import model_service

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), '..', 'uploads')
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")

    file_id = str(uuid.uuid4())
    file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")

    try:
        # Save file asynchronously
        async with aiofiles.open(file_path, 'wb') as out_file:
            content = await file.read()
            await out_file.write(content)

        # Read CSV to pandas
        df = pd.read_csv(file_path)

        # Preprocess exactly as in training
        df_processed = df.copy()
        if 'Date' in df_processed.columns:
            df_processed = df_processed.drop(columns=['Date'])
        if 'Sales' in df_processed.columns:
            df_processed = df_processed.drop(columns=['Sales'])

        # Apply the same encoding used during training
        df_processed = pd.get_dummies(df_processed, drop_first=True)

        # Match training columns
        df_processed = df_processed.reindex(columns=model_service.feature_columns, fill_value=0)

        # Predict
        predictions = model_service.predict_batch(df_processed.to_dict('records'))
        
        # Log to DB
        from database import SessionLocal, PredictionLog
        db = SessionLocal()
        try:
            log_entry = PredictionLog(
                prediction_type="batch_upload",
                batch_count=len(predictions),
                predicted_sales=sum(predictions)/len(predictions) if predictions else 0
            )
            db.add(log_entry)
            db.commit()
        finally:
            db.close()
        
        # Add predictions to the original dataframe
        df['Predicted_Sales'] = predictions
        
        # Return records directly for the frontend to render
        return {
            "status": "success",
            "message": "File processed successfully",
            "predictions": predictions,
            "data": df.to_dict('records')
        }

    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

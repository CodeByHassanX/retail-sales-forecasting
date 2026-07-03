import pickle
import pandas as pd
import numpy as np
import os
import logging

logger = logging.getLogger(__name__)

class ModelService:
    def __init__(self):
        self.model = None
        self.feature_columns = None
        self.load_model()

    def load_model(self):
        try:
            model_path = os.path.join(os.path.dirname(__file__), '..', 'models', 'xgboost_model.pkl')
            features_path = os.path.join(os.path.dirname(__file__), '..', 'models', 'feature_columns.pkl')
            
            with open(model_path, 'rb') as f:
                self.model = pickle.load(f)
            
            with open(features_path, 'rb') as f:
                self.feature_columns = pickle.load(f)
                
            logger.info("Model and feature columns loaded successfully.")
        except Exception as e:
            logger.error(f"Error loading model: {e}")
            raise e

    def predict(self, input_data: dict) -> float:
        df = pd.DataFrame([input_data])
        # Ensure correct column order
        df = df[self.feature_columns]
        prediction = self.model.predict(df)[0]
        # xgboost might return numpy float, convert to native python float
        return float(prediction)

    def predict_batch(self, input_data_list: list[dict]) -> list[float]:
        df = pd.DataFrame(input_data_list)
        df = df[self.feature_columns]
        predictions = self.model.predict(df)
        return [float(p) for p in predictions]

    def get_feature_importance(self):
        if hasattr(self.model, 'feature_importances_'):
            importances = self.model.feature_importances_
            return [{"feature": f, "importance": float(imp)} for f, imp in zip(self.feature_columns, importances)]
        return []

model_service = ModelService()

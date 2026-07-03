from pydantic import BaseModel, Field
from typing import List, Optional, Union

class PredictionRequest(BaseModel):
    Store: int
    DayOfWeek: int
    Customers: float
    Open: int
    Promo: int
    SchoolHoliday: int
    Year: int
    Month: int
    Day: int
    Weekday: int
    Week_of_Year: int
    Quarter: int
    ISWeekend: int
    Sales_Lag_1: float
    Sales_Lag_7: float
    Sales_Lag_30: float
    Rolling_Mean_7: float
    Rolling_Mean_30: float
    Rolling_STD_7: float
    Rolling_STD_30: float
    StateHoliday_0: int
    StateHoliday_a: int

class PredictionResponse(BaseModel):
    prediction: float
    status: str

class BatchPredictionRequest(BaseModel):
    records: List[PredictionRequest]

class BatchPredictionResponse(BaseModel):
    predictions: List[float]
    status: str


from pathlib import Path

import joblib
import numpy as np
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from api.analytics import router as analytics_router


# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

PRICE_MODEL_PATH = BASE_DIR / "models" / "price_model.pkl"
SUPERHOST_MODEL_PATH = BASE_DIR / "models" / "superhost_model.pkl"

CLUSTERING_PREPROCESSOR_PATH = (
    BASE_DIR / "models" / "clustering_preprocessor.pkl"
)
KMEANS_MODEL_PATH = BASE_DIR / "models" / "kmeans_model.pkl"


# Load trained models
try:
    price_model = joblib.load(PRICE_MODEL_PATH)
    superhost_model = joblib.load(SUPERHOST_MODEL_PATH)

    clustering_preprocessor = joblib.load(
        CLUSTERING_PREPROCESSOR_PATH
    )
    kmeans_model = joblib.load(KMEANS_MODEL_PATH)

except FileNotFoundError as error:
    raise RuntimeError(
        f"Required model file not found: {error.filename}. "
        "Please check the models folder."
    )


# FastAPI application
app = FastAPI(
    title="Airbnb Property & Market Intelligence API",
    description=(
        "API for price prediction, Superhost prediction, "
        "property clustering and market analytics."
    ),
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://airbnb-intelligence-1.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register analytics router
app.include_router(analytics_router)


# PRICE PREDICTION INPUT
class PricePredictionInput(BaseModel):
    accommodates: int = Field(gt=0)
    bedrooms: float = Field(ge=0)
    beds: float = Field(ge=0)
    minimum_nights: int = Field(ge=1)
    maximum_nights: int = Field(ge=1)
    host_listings_count: float = Field(ge=0)
    availability_365: float = Field(ge=0)
    number_of_reviews: float = Field(ge=0)
    review_scores_rating: float | None = None
    room_type: str
    property_type: str
    neighbourhood_cleansed: str


# SUPERHOST PREDICTION INPUT
class SuperhostPredictionInput(BaseModel):
    accommodates: int = Field(gt=0)
    bedrooms: float = Field(ge=0)
    beds: float = Field(ge=0)
    minimum_nights: int = Field(ge=1)
    maximum_nights: int = Field(ge=1)
    host_listings_count: float = Field(ge=0)
    availability_365: float = Field(ge=0)
    number_of_reviews: float = Field(ge=0)
    review_scores_rating: float | None = None
    room_type: str
    property_type: str
    neighbourhood_cleansed: str


# CLUSTERING INPUT
class ClusteringInput(BaseModel):
    price: float = Field(gt=0)
    accommodates: int = Field(gt=0)
    bedrooms: float = Field(ge=0)
    beds: float = Field(ge=0)
    minimum_nights: int = Field(ge=1)
    number_of_reviews: float = Field(ge=0)
    review_scores_rating: float | None = None
    availability_365: float = Field(ge=0, le=365)
    room_type: str
    property_type: str
    host_is_superhost: bool


# HOME ENDPOINT
@app.get("/")
def home():
    return {
        "message": "Welcome to Airbnb Property & Market Intelligence API",
        "status": "Running"
    }


# HEALTH ENDPOINT
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "price_model_loaded": price_model is not None,
        "superhost_model_loaded": superhost_model is not None,
        "clustering_model_loaded": kmeans_model is not None
    }


# PRICE PREDICTION ENDPOINT
@app.post("/predict/price")
def predict_price(data: PricePredictionInput):
    try:
        input_data = pd.DataFrame([data.model_dump()])
        prediction = float(price_model.predict(input_data)[0])

        if not np.isfinite(prediction) or prediction <= 0:
            raise HTTPException(
                status_code=422,
                detail="Model returned an invalid nightly price."
            )

        return {
            "predicted_nightly_price": round(prediction, 2),
            "currency": "USD"
        }

    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Price prediction failed: {str(error)}"
        )


# SUPERHOST PREDICTION ENDPOINT
@app.post("/predict/superhost")
def predict_superhost(data: SuperhostPredictionInput):
    try:
        input_data = pd.DataFrame([data.model_dump()])
        prediction = int(superhost_model.predict(input_data)[0])

        probabilities = superhost_model.predict_proba(input_data)[0]
        classes = list(
            superhost_model.named_steps["model"].classes_
        )
        superhost_index = classes.index(1)

        return {
            "prediction": prediction,
            "result": (
                "Superhost" if prediction == 1
                else "Not Superhost"
            ),
            "superhost_probability": round(
                float(probabilities[superhost_index]) * 100,
                2
            )
        }

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Superhost prediction failed: {str(error)}"
        )


# CLUSTERING PREDICTION ENDPOINT
@app.post("/predict/cluster")
def predict_cluster(data: ClusteringInput):
    try:
        input_data = pd.DataFrame([data.model_dump()])

        transformed_data = clustering_preprocessor.transform(
            input_data
        )

        cluster = int(
            kmeans_model.predict(transformed_data)[0]
        )

        return {
            "cluster_id": cluster,
            "total_clusters": int(kmeans_model.n_clusters),
            "model": "KMeans"
        }

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Clustering prediction failed: {str(error)}"
        )

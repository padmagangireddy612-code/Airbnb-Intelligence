
from pathlib import Path

import joblib
import pandas as pd


BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = BASE_DIR / "models"

PRICE_MODEL_PATH = MODEL_DIR / "price_model.pkl"
SUPERHOST_MODEL_PATH = MODEL_DIR / "superhost_model.pkl"


# Load trained models
price_model = joblib.load(PRICE_MODEL_PATH)
superhost_model = joblib.load(SUPERHOST_MODEL_PATH)


def predict_price(property_data):
    """
    Predict Airbnb nightly price.

    property_data must contain the same feature columns
    used during price model training.
    """

    input_df = pd.DataFrame([property_data])

    prediction = price_model.predict(input_df)

    return round(float(prediction[0]), 2)


def predict_superhost(property_data):
    """
    Predict whether the host is a Superhost.
    """

    input_df = pd.DataFrame([property_data])

    prediction = int(superhost_model.predict(input_df)[0])

    probability = superhost_model.predict_proba(input_df)[0]

    classes = list(superhost_model.named_steps["model"].classes_)
    superhost_index = classes.index(1)

    confidence = float(probability[superhost_index]) * 100

    return {
        "prediction": "Superhost" if prediction == 1 else "Not Superhost",
        "confidence": round(confidence, 2)
    }

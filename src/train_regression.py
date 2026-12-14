
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer, TransformedTargetRegressor
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

# MLflow tracking import
from mlflow_tracking import start_experiment, log_model_metrics


# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

DATA_PATH = BASE_DIR / "data" / "processed" / "cleaned_listings.csv"
MODEL_DIR = BASE_DIR / "models"
REPORT_DIR = BASE_DIR / "reports"

MODEL_DIR.mkdir(exist_ok=True)
REPORT_DIR.mkdir(exist_ok=True)


# Load dataset
df = pd.read_csv(DATA_PATH)


# Clean price
df["price"] = (
    df["price"].astype(str)
    .str.replace("$", "", regex=False)
    .str.replace(",", "", regex=False)
)

df["price"] = pd.to_numeric(df["price"], errors="coerce")
df = df.dropna(subset=["price"])
df = df[df["price"] > 0].copy()


# Features
numeric_features = [
    "accommodates", "bedrooms", "bathrooms", "beds",
    "minimum_nights", "maximum_nights",
    "host_listings_count", "host_total_listings_count",
    "availability_365", "number_of_reviews",
    "review_scores_rating"
]

categorical_features = [
    "room_type", "property_type", "neighbourhood_cleansed"
]

numeric_features = [
    col for col in numeric_features
    if col in df.columns and df[col].notna().any()
]

categorical_features = [
    col for col in categorical_features
    if col in df.columns and df[col].notna().any()
]

features = numeric_features + categorical_features

X = df[features]
y = df["price"]


# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# Numeric preprocessing
numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])


# Categorical preprocessing
categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])


preprocessor = ColumnTransformer([
    ("num", numeric_pipeline, numeric_features),
    ("cat", categorical_pipeline, categorical_features)
])


# Random Forest with log transformation
regression_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", RandomForestRegressor(
        n_estimators=100,
        max_depth=15,
        random_state=42,
        n_jobs=-1
    ))
])


model = TransformedTargetRegressor(
    regressor=regression_pipeline,
    func=np.log1p,
    inverse_func=np.expm1
)


# Train
print("Training Random Forest Log Model...")
model.fit(X_train, y_train)


# Evaluate
predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
rmse = np.sqrt(mean_squared_error(y_test, predictions))
r2 = r2_score(y_test, predictions)


# MLflow Tracking
print("\nLogging experiment to MLflow...")

start_experiment("Airbnb Price Prediction")

log_model_metrics(
    model_name="Random Forest Regression",
    parameters={
        "n_estimators": 100,
        "max_depth": 15,
        "random_state": 42,
        "test_size": 0.2,
        "target_transformation": "log1p"
    },
    metrics={
        "MAE": float(mae),
        "RMSE": float(rmse),
        "R2_Score": float(r2)
    }
)

print("MLflow tracking completed!")


# Display results
print("\nPRICE REGRESSION RESULTS")
print("------------------------")
print("MAE:", round(mae, 2))
print("RMSE:", round(rmse, 2))
print("R2 Score:", round(r2, 4))
print("Minimum Prediction:", round(float(predictions.min()), 2))
print("Maximum Prediction:", round(float(predictions.max()), 2))


# Save model
MODEL_PATH = MODEL_DIR / "price_model.pkl"
joblib.dump(model, MODEL_PATH)


# Save evaluation report
results = pd.DataFrame([{
    "Model": "Random Forest (Log)",
    "MAE": mae,
    "RMSE": rmse,
    "R2 Score": r2
}])

results.to_csv(REPORT_DIR / "regression_results.csv", index=False)


print("\nModel saved:", MODEL_PATH)
print("Report saved:", REPORT_DIR / "regression_results.csv")

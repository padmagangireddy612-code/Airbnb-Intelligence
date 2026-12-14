
from pathlib import Path

import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix,
    roc_auc_score
)
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

# MLflow tracking
from mlflow_tracking import start_experiment, log_model_metrics


# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

DATA_PATH = BASE_DIR / "data" / "processed" / "cleaned_listings.csv"
MODEL_DIR = BASE_DIR / "models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)


# Start MLflow experiment
start_experiment("Airbnb Superhost Classification")


# Load dataset
df = pd.read_csv(DATA_PATH)

print("Dataset shape:", df.shape)


# Prepare target column
df["host_is_superhost"] = (
    df["host_is_superhost"]
    .replace({"t": 1, "f": 0})
)

df["host_is_superhost"] = pd.to_numeric(
    df["host_is_superhost"], errors="coerce"
)

df = df.dropna(subset=["host_is_superhost"])

df["host_is_superhost"] = df["host_is_superhost"].astype(int)

# Keep only valid binary labels
df = df[df["host_is_superhost"].isin([0, 1])]


# Select features
numeric_features = [
    "accommodates",
    "bedrooms",
    "beds",
    "minimum_nights",
    "maximum_nights",
    "host_listings_count",
    "availability_365",
    "number_of_reviews",
    "review_scores_rating",
]

categorical_features = [
    "room_type",
    "property_type",
    "neighbourhood_cleansed",
]

numeric_features = [
    col for col in numeric_features if col in df.columns
]

categorical_features = [
    col for col in categorical_features if col in df.columns
]

feature_columns = numeric_features + categorical_features

if not feature_columns:
    raise ValueError("No usable feature columns found.")

X = df[feature_columns].copy()
y = df["host_is_superhost"].copy()

for col in numeric_features:
    X[col] = pd.to_numeric(X[col], errors="coerce")

for col in categorical_features:
    X[col] = X[col].fillna("Unknown").astype(str)


print("\nSuperhost target distribution:")
print(y.value_counts())


# Preprocessing
numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numeric_features),
    ("categorical", categorical_pipeline, categorical_features)
])


# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("\nTraining rows:", len(X_train))
print("Testing rows:", len(X_test))


# Define models
models = {
    "Logistic Regression": LogisticRegression(
        max_iter=1000,
        class_weight="balanced"
    ),

    "Random Forest": RandomForestClassifier(
        n_estimators=100,
        max_depth=15,
        random_state=42,
        class_weight="balanced",
        n_jobs=-1
    )
}


results = []

best_model = None
best_f1 = -1
best_model_name = None


# Train and evaluate
for model_name, model in models.items():

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("model", model)
    ])

    print(f"\nTraining {model_name}...")

    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)
    probabilities = pipeline.predict_proba(X_test)[:, 1]

    accuracy = accuracy_score(y_test, predictions)
    precision = precision_score(
        y_test, predictions, zero_division=0
    )
    recall = recall_score(
        y_test, predictions, zero_division=0
    )
    f1 = f1_score(
        y_test, predictions, zero_division=0
    )
    auc = roc_auc_score(y_test, probabilities)

    print("Accuracy:", round(accuracy, 4))
    print("Precision:", round(precision, 4))
    print("Recall:", round(recall, 4))
    print("F1 Score:", round(f1, 4))
    print("ROC AUC:", round(auc, 4))

    print("\nClassification Report:")
    print(classification_report(
        y_test, predictions, zero_division=0
    ))

    print("Confusion Matrix:")
    print(confusion_matrix(y_test, predictions))

    # MLflow: Log each model separately
    model_parameters = {
        key: str(value)
        for key, value in model.get_params().items()
        if isinstance(value, (str, int, float, bool))
    }

    model_parameters["test_size"] = 0.2
    model_parameters["random_state"] = 42

    log_model_metrics(
        model_name=model_name,
        parameters=model_parameters,
        metrics={
            "Accuracy": float(accuracy),
            "Precision": float(precision),
            "Recall": float(recall),
            "F1_Score": float(f1),
            "ROC_AUC": float(auc)
        }
    )

    print(f"MLflow tracking completed for {model_name}!")

    results.append({
        "Model": model_name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1,
        "ROC AUC": auc
    })

    if f1 > best_f1:
        best_f1 = f1
        best_model = pipeline
        best_model_name = model_name


# Save best model
model_path = MODEL_DIR / "superhost_model.pkl"

joblib.dump(best_model, model_path)

print("\nBest Model:", best_model_name)
print("Best F1 Score:", round(best_f1, 4))
print("Model saved:", model_path)


# Save comparison report
results_df = pd.DataFrame(results)

report_path = BASE_DIR / "reports" / "classification_results.csv"
report_path.parent.mkdir(parents=True, exist_ok=True)

results_df.to_csv(report_path, index=False)

print("\nModel Comparison:")
print(results_df.to_string(index=False))

print("\nResults saved:", report_path)

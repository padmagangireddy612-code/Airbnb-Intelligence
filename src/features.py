
import pandas as pd


NUMERIC_FEATURES = [
    "accommodates",
    "bedrooms",
    "bathrooms",
    "beds",
    "minimum_nights",
    "maximum_nights",
    "host_listings_count",
    "host_total_listings_count",
    "availability_365",
    "number_of_reviews",
    "review_scores_rating",
]

CATEGORICAL_FEATURES = [
    "room_type",
    "property_type",
    "neighbourhood_cleansed",
]


def prepare_features(df, target_column):
    """Prepare input features and target for ML models."""

    df = df.copy()

    available_numeric = [
        col for col in NUMERIC_FEATURES if col in df.columns
    ]

    available_categorical = [
        col for col in CATEGORICAL_FEATURES if col in df.columns
    ]

    feature_columns = available_numeric + available_categorical

    if target_column not in df.columns:
        raise ValueError(
            f"Target column '{target_column}' not found."
        )

    if not feature_columns:
        raise ValueError("No suitable feature columns found.")

    X = df[feature_columns].copy()
    y = df[target_column].copy()

    for col in available_numeric:
        X[col] = pd.to_numeric(X[col], errors="coerce")

    for col in available_categorical:
        X[col] = X[col].fillna("Unknown").astype(str)

    return X, y


def prepare_price_data(df):
    """Prepare data for nightly price prediction."""

    df = df.copy()

    df["price"] = pd.to_numeric(df["price"], errors="coerce")

    df = df.dropna(subset=["price"])
    df = df[df["price"] > 0]

    return prepare_features(df, "price")


def prepare_superhost_data(df):
    """Prepare data for Superhost classification."""

    df = df.copy()

    df["host_is_superhost"] = (
        df["host_is_superhost"]
        .replace({"t": 1, "f": 0})
    )

    df["host_is_superhost"] = pd.to_numeric(
        df["host_is_superhost"], errors="coerce"
    )

    df = df.dropna(subset=["host_is_superhost"])

    return prepare_features(df, "host_is_superhost")

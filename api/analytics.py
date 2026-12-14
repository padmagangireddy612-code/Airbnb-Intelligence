
from pathlib import Path

import joblib
import pandas as pd

from fastapi import APIRouter, HTTPException


# -----------------------------------
# CREATE API ROUTER
# -----------------------------------

router = APIRouter(
    prefix="/api/market",
    tags=["Market Intelligence"]
)

# -----------------------------------
# PROJECT ROOT DIRECTORY
# -----------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent


# -----------------------------------
# DATASET AND MODEL PATHS
# -----------------------------------

DATA_PATH = (
    BASE_DIR / "data" / "processed" / "cleaned_listings.csv"
)

APRIORI_MODEL_PATH = (
    BASE_DIR / "models" / "airbnb_amenity_apriori.pkl"
)

REVIEW_NLP_MODEL_PATH = (
    BASE_DIR / "models" / "airbnb_review_nlp.pkl"
)

SENTIMENT_DISTRIBUTION_PATH = (
    BASE_DIR / "data" / "processed" / "sentiment_distribution.csv"
)

REVIEW_TOPICS_PATH = (
    BASE_DIR / "data" / "processed" / "lda_review_topics.csv"
)

COMMON_WORDS_PATH = (
    BASE_DIR / "data" / "processed" / "common_review_words.csv"
)

LISTING_SENTIMENT_PATH = (
    BASE_DIR / "data" / "processed" / "listing_sentiment_summary.csv"
)


# -----------------------------------
# LOAD APRIORI MODEL
# -----------------------------------

try:

    apriori_model = joblib.load(APRIORI_MODEL_PATH)

except FileNotFoundError as error:

    raise RuntimeError(
        f"Apriori model not found: {error.filename}"
    )


# -----------------------------------
# LOAD REVIEW NLP MODEL
# -----------------------------------

try:

    review_nlp_model = joblib.load(REVIEW_NLP_MODEL_PATH)

except FileNotFoundError as error:

    raise RuntimeError(
        f"Review NLP model not found: {error.filename}"
    )


# -----------------------------------
# LOAD AIRBNB LISTINGS
# -----------------------------------

def load_listings():

    try:

        df = pd.read_csv(DATA_PATH)

        if "price" in df.columns:

            df["price"] = (
                df["price"]
                .astype(str)
                .str.replace("$", "", regex=False)
                .str.replace(",", "", regex=False)
            )

            df["price"] = pd.to_numeric(
                df["price"],
                errors="coerce"
            )

        return df

    except FileNotFoundError:

        raise HTTPException(
            status_code=404,
            detail=f"Dataset not found: {DATA_PATH}"
        )


# -----------------------------------
# 1. MARKET OVERVIEW API
# -----------------------------------

@router.get("/overview")
def market_overview():

    df = load_listings()

    total_properties = len(df)

    price_data = (
        df["price"].dropna()
        if "price" in df.columns
        else pd.Series(dtype=float)
    )

    average_price = (
        float(price_data.mean())
        if not price_data.empty
        else 0
    )

    median_price = (
        float(price_data.median())
        if not price_data.empty
        else 0
    )

    average_rating = (
        float(df["review_scores_rating"].mean())
        if "review_scores_rating" in df.columns
        else 0
    )

    neighbourhood_count = (
        int(df["neighbourhood_cleansed"].nunique())
        if "neighbourhood_cleansed" in df.columns
        else 0
    )

    return {
        "total_properties": total_properties,
        "average_price": round(average_price, 2),
        "median_price": round(median_price, 2),
        "average_rating": round(average_rating, 2),
        "neighbourhood_count": neighbourhood_count
    }


# -----------------------------------
# 2. NEIGHBOURHOOD ANALYTICS API
# -----------------------------------

@router.get("/neighbourhoods")
def neighbourhood_analytics():

    df = load_listings()

    required_columns = [
        "neighbourhood_cleansed",
        "price"
    ]

    if not all(
        col in df.columns
        for col in required_columns
    ):

        raise HTTPException(
            status_code=400,
            detail="Required neighbourhood or price columns are missing"
        )

    result = (
        df.groupby("neighbourhood_cleansed")["price"]
        .agg(["count", "mean", "median"])
        .reset_index()
        .sort_values("mean", ascending=False)
        .head(20)
    )

    result = result.rename(
        columns={
            "count": "property_count",
            "mean": "average_price",
            "median": "median_price"
        }
    )

    result = result.fillna(0)

    return result.to_dict(orient="records")


# -----------------------------------
# 3. ROOM TYPE ANALYTICS API
# -----------------------------------

@router.get("/room-types")
def room_type_analytics():

    df = load_listings()

    if "room_type" not in df.columns:

        raise HTTPException(
            status_code=400,
            detail="room_type column is missing"
        )

    result = (
        df.groupby("room_type")
        .agg(
            property_count=("room_type", "count"),
            average_price=("price", "mean")
        )
        .reset_index()
    )

    result["average_price"] = (
        result["average_price"]
        .fillna(0)
        .round(2)
    )

    return result.to_dict(orient="records")


# -----------------------------------
# 4. APRIORI ITEMSET FORMATTER
# -----------------------------------

def convert_amenities(value):

    if isinstance(value, str):

        return sorted(
            item.strip()
            for item in value.split(",")
            if item.strip()
        )

    return sorted(list(value))


def format_itemsets(data, limit=10):

    results = []

    for _, row in data.head(limit).iterrows():

        results.append({
            "amenities": convert_amenities(
                row["itemsets"]
            ),
            "support": round(
                float(row["support"]), 4
            )
        })

    return results


# -----------------------------------
# 5. APRIORI ASSOCIATION RULE FORMATTER
# -----------------------------------

def format_rules(data, limit=10):

    results = []

    for _, row in data.head(limit).iterrows():

        results.append({
            "antecedents": convert_amenities(
                row["antecedents"]
            ),
            "consequents": convert_amenities(
                row["consequents"]
            ),
            "support": round(
                float(row["support"]), 4
            ),
            "confidence": round(
                float(row["confidence"]), 4
            ),
            "lift": round(
                float(row["lift"]), 4
            )
        })

    return results


# -----------------------------------
# 6. APRIORI AMENITY ANALYSIS API
# -----------------------------------

@router.get("/amenities")
def get_amenity_analysis():

    try:

        return {
            "top_amenities": (
                apriori_model["top_amenities"][:10]
            ),

            "frequent_itemsets": format_itemsets(
                apriori_model["frequent_itemsets"]
            ),

            "association_rules": format_rules(
                apriori_model["association_rules"]
            ),

            "strong_rules": format_rules(
                apriori_model["strong_rules"]
            )
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Apriori analysis failed: {str(error)}"
        )


# -----------------------------------
# 7. REVIEW NLP ANALYTICS API
# -----------------------------------

@router.get("/reviews")
def review_nlp_analytics():

    try:

        # Load processed review datasets
        distribution_df = pd.read_csv(
            SENTIMENT_DISTRIBUTION_PATH
        )

        topics_df = pd.read_csv(
            REVIEW_TOPICS_PATH
        )

        words_df = pd.read_csv(
            COMMON_WORDS_PATH
        )

        listing_df = pd.read_csv(
            LISTING_SENTIMENT_PATH
        )

        # Validate required columns
        required_columns = [
            "sentiment",
            "review_count",
            "percentage"
        ]

        if not all(
            column in distribution_df.columns
            for column in required_columns
        ):

            raise ValueError(
                "Required sentiment distribution columns are missing"
            )

        # Total reviews and sentiment counts
        sentiment_counts = {
            str(row["sentiment"]): int(row["review_count"])
            for _, row in distribution_df.iterrows()
        }

        total_reviews = sum(
            sentiment_counts.values()
        )

        # Sentiment distribution
        sentiment_distribution = (
            distribution_df.to_dict(
                orient="records"
            )
        )

        # LDA topics
        topics = topics_df.to_dict(
            orient="records"
        )

        # Common review words
        common_words = words_df.head(10).to_dict(
            orient="records"
        )

        # Listing sentiment summary
        listing_summary = listing_df.head(10).to_dict(
            orient="records"
        )

        return {
            "total_reviews": total_reviews,
            "sentiment_counts": sentiment_counts,
            "sentiment_distribution": sentiment_distribution,
            "lda_topics": topics,
            "common_review_words": common_words,
            "listing_sentiment_summary": listing_summary,
            "nlp_components_loaded": list(
                review_nlp_model.keys()
            )
        }

    except FileNotFoundError as error:

        raise HTTPException(
            status_code=404,
            detail=f"Review NLP file not found: {error.filename}"
        )

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Review NLP analysis failed: {str(error)}"
        )

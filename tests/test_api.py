
import sys
from pathlib import Path

# Add project root to Python import path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from fastapi.testclient import TestClient
from api.main import app

# Create test client
client = TestClient(app)


# 1. Test Root API
def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "Running"
    assert "Welcome to Airbnb" in data["message"]


# 2. Test Overview API
def test_overview_endpoint():
    response = client.get("/market/overview")

    assert response.status_code == 200

    data = response.json()

    assert data["total_properties"] == 7657
    assert data["average_price"] > 0
    assert data["median_price"] > 0


# 3. Test Neighbourhoods API
def test_neighbourhoods_endpoint():
    response = client.get("/market/neighbourhoods")

    assert response.status_code == 200

    data = response.json()

    assert isinstance(data, list)
    assert len(data) > 0


# 4. Test Room Types API
def test_room_types_endpoint():
    response = client.get("/market/room-types")

    assert response.status_code == 200

    data = response.json()

    assert isinstance(data, list)
    assert len(data) == 4


# 5. Test Amenities API
def test_amenities_endpoint():
    response = client.get("/market/amenities")

    assert response.status_code == 200

    data = response.json()

    assert "top_amenities" in data
    assert "frequent_itemsets" in data
    assert "association_rules" in data


# 6. Test Reviews API
def test_reviews_endpoint():
    response = client.get("/market/reviews")

    assert response.status_code == 200

    data = response.json()

    assert data["total_reviews"] > 0
    assert "sentiment_counts" in data
    assert "lda_topics" in data
    
    
    
    
# 7. Test Price Prediction API
def test_price_prediction_endpoint():
    payload = {
        "accommodates": 4,
        "bedrooms": 2,
        "beds": 2,
        "minimum_nights": 2,
        "maximum_nights": 30,
        "host_listings_count": 1,
        "availability_365": 180,
        "number_of_reviews": 50,
        "review_scores_rating": 4.8,
        "room_type": "Entire home/apt",
        "property_type": "Entire rental unit",
        "neighbourhood_cleansed": "Wallingford"
    }

    response = client.post("/predict/price", json=payload)

    assert response.status_code == 200

    data = response.json()

    assert data["predicted_nightly_price"] > 0
    assert data["currency"] == "USD"


# 8. Test Superhost Prediction API
def test_superhost_prediction_endpoint():
    payload = {
        "accommodates": 4,
        "bedrooms": 2,
        "beds": 2,
        "minimum_nights": 2,
        "maximum_nights": 30,
        "host_listings_count": 1,
        "availability_365": 180,
        "number_of_reviews": 50,
        "review_scores_rating": 4.8,
        "room_type": "Entire home/apt",
        "property_type": "Entire rental unit",
        "neighbourhood_cleansed": "Wallingford"
    }

    response = client.post("/predict/superhost", json=payload)

    assert response.status_code == 200

    data = response.json()

    assert data["result"] in ["Superhost", "Not Superhost"]
    assert 0 <= data["superhost_probability"] <= 100


# 9. Test Clustering Prediction API
def test_clustering_prediction_endpoint():
    payload = {
        "price": 250,
        "accommodates": 4,
        "bedrooms": 2,
        "beds": 2,
        "minimum_nights": 2,
        "number_of_reviews": 50,
        "review_scores_rating": 4.8,
        "availability_365": 200,
        "room_type": "Entire home/apt",
        "property_type": "Entire rental unit",
        "host_is_superhost": True
    }

    response = client.post("/predict/cluster", json=payload)

    assert response.status_code == 200

    data = response.json()

    assert data["cluster_id"] in [0, 1]
    assert data["total_clusters"] == 2
    assert data["model"] == "KMeans"

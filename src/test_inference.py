
from inference import predict_price, predict_superhost


# Sample Airbnb property details
property_data = {
    "accommodates": 4,
    "bedrooms": 2,
    "bathrooms": None,
    "beds": 2,
    "minimum_nights": 2,
    "maximum_nights": 30,
    "host_listings_count": 1,
    "host_total_listings_count": None,
    "availability_365": 200,
    "number_of_reviews": 25,
    "review_scores_rating": 95.0,
    "room_type": "Entire home/apt",
    "property_type": "Entire rental unit",
    "neighbourhood_cleansed": "Capitol Hill"
}


# Price Prediction
print("\n========== PRICE PREDICTION ==========")

price = predict_price(property_data)

print("Predicted Nightly Price: $", price)


# Superhost Prediction
print("\n========== SUPERHOST PREDICTION ==========")

result = predict_superhost(property_data)

print("Prediction:", result["prediction"])
print("Confidence:", result["confidence"], "%")

# Airbnb Property & Market Intelligence Platform

## 1. Project Overview

The Airbnb Property & Market Intelligence Platform is an end-to-end Data Science and Machine Learning project designed to analyze Airbnb listings, understand market trends, and generate useful property insights.

The platform provides interactive analytics dashboards, machine learning predictions, property clustering, amenity association analysis, and guest review sentiment analysis.

## 2. Project Objectives

- Analyze Airbnb property and pricing trends.
- Identify high-value neighbourhoods.
- Predict estimated property prices.
- Classify Superhost status.
- Segment properties using clustering techniques.
- Discover relationships between property amenities.
- Analyze guest reviews and sentiment.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Analysis | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Backend | FastAPI |
| Frontend | React, Vite |
| NLP | NLTK, TF-IDF, LDA, VADER |
| Association Rules | Mlxtend, Apriori |
| Experiment Tracking | MLflow |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Deployment | Render |
| Version Control | Git, GitHub |

## 4. Dataset Information

**Dataset:** Seattle Airbnb – Inside Airbnb

The project uses listings, calendar, and reviews datasets.

| Dataset | Original Rows | Columns |
|---|---:|---:|
| Listings | 7,657 | 90 |
| Calendar | 2,794,810 | 5 |
| Reviews | 636,496 | 6 |

**Dataset Source:** [Inside Airbnb – Get the Data](https://insideairbnb.com/get-the-data/)

**Data Cleaning Note:** The original reviews dataset contained 636,496 rows. After duplicate removal, 632,933 unique reviews remained.

## 5. Machine Learning Modules

### Price Prediction

- Algorithm: Random Forest Regression.
- Predicts estimated nightly property prices.

### Superhost Classification

- Algorithms: Logistic Regression and Random Forest.
- Predicts whether a host is likely to be a Superhost.

### Property Clustering

- Algorithms: KMeans and Hierarchical Clustering.
- PCA for dimensionality reduction.
- Identifies different property segments.

### Amenity Analysis

- Algorithm: Apriori Association Rule Mining.
- Identifies frequently occurring amenity combinations and association rules.

### Guest Review Analysis

- TF-IDF.
- CountVectorizer.
- LDA Topic Modeling.
- VADER Sentiment Analysis.

## 6. Model Evaluation Results

### Price Prediction – Random Forest Regression

| Metric | Value |
|---|---:|
| MAE | 83.4569 |
| RMSE | 366.7562 |
| R² Score | 0.1761 |

### Superhost Classification

| Metric | Logistic Regression | Random Forest |
|---|---:|---:|
| Accuracy | 0.7448 | 0.8198 |
| ROC-AUC | 0.8135 | 0.9013 |

Random Forest achieved better classification performance than Logistic Regression based on the evaluated accuracy and ROC-AUC scores.

### Property Clustering

| Metric | Result |
|---|---:|
| Number of Clusters | 2 |
| KMeans Silhouette Score | 0.1649 |
| Hierarchical Silhouette Score | 0.2724 |
| PCA Explained Variance | 0.4642 |

*Note: These clustering values are from the notebook evaluation results.*

## 7. Exploratory Data Analysis – Business Insights

The exploratory data analysis of Seattle Airbnb listings revealed the following business insights:

1. **Room Type:** Entire home/apt is the most common room type in the dataset.
2. **Popular Neighbourhood:** Belltown has the highest number of Airbnb listings.
3. **Average Price:** The average nightly listing price is $276.99.
4. **Property Capacity:** The average property accommodates approximately 4.14 guests.
5. **Superhost Listings:** 4,149 listings belong to Superhosts.

These insights help understand property distribution, pricing patterns, guest capacity, and host performance in the Seattle Airbnb market.

## 8. Project Architecture

```text
Airbnb-Intelligence/
│
├── api/
├── data/
│   ├── raw/
│   └── processed/
├── notebooks/
├── models/
├── frontend/
├── tests/
├── Dockerfile
├── requirements.txt
├── mlflow_tracking.py
└── README.md
```

## 9. Run the Backend

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Start the FastAPI backend:

```bash
uvicorn api.main:app --reload --port 8000
```

API Documentation:

http://127.0.0.1:8000/docs

## 10. Run the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

## 11. Run Using Docker

Build the Docker image:

```bash
docker build -t airbnb-intelligence .
```

Run the Docker container:

```bash
docker run -d --name airbnb-container -p 8000:8000 airbnb-intelligence
```

Check running containers:

```bash
docker ps
```

## 12. MLflow Tracking

MLflow is used to track machine learning experiments, model parameters, evaluation metrics, and experiment runs.

Start the MLflow UI:

```bash
mlflow ui --port 5000
```

Open the dashboard:

http://127.0.0.1:5000

The project tracks experiments for:

- Airbnb Price Prediction.
- Airbnb Superhost Classification.
- Airbnb Property Clustering.

## 13. CI/CD

GitHub Actions is used to automate project testing and continuous integration.

The workflow helps verify code changes and identify errors during the development process.

## 14. Deployment

**GitHub Repository:**

https://github.com/padmagangireddy612-code/Airbnb-Intelligence

**Frontend Deployment:**

https://airbnb-intelligence-1.onrender.com

**Backend Deployment:**

https://airbnb-intelligence.onrender.com

## 15. Project Status

- [x] Data collection and preprocessing
- [x] Exploratory Data Analysis
- [x] Machine Learning Models
- [x] NLP and Sentiment Analysis
- [x] Association Rule Mining
- [x] FastAPI Backend
- [x] React Dashboard
- [x] MLflow Tracking Setup
- [x] Docker Build and Container Test
- [x] GitHub Actions Verification
- [x] Render Deployment

## 16. Limitations

- Price predictions are estimates and may differ from actual listing prices.
- Model performance depends on the available dataset and selected features.
- Association rules identify relationships between amenities but do not establish causation.
- The analysis is based on the selected Seattle Airbnb dataset snapshot and may not represent the entire Airbnb market.

---

**Developed as an End-to-End Data Science and Machine Learning Project.**
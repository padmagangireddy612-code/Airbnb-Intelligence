# Airbnb Property & Market Intelligence Platform

## 1. Project Overview

The Airbnb Property & Market Intelligence Platform is a data science and machine learning project designed to analyze Airbnb listings, understand market trends, and generate intelligent property insights.

The platform provides interactive analytics dashboards, machine learning predictions, property clustering, amenity association analysis, and guest review sentiment analysis.

## 2. Project Objectives

- Analyze Airbnb property and pricing trends.
- Identify high-value neighbourhoods.
- Predict property prices.
- Classify Superhost status.
- Segment properties using clustering.
- Discover relationships between property amenities.
- Analyze guest reviews and sentiment.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Analysis | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Data Visualization | React |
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

Dataset: Seattle Airbnb Inside Airbnb

| Dataset | Rows | Columns |
|---|---:|---:|
| Listings | 7,657 | 90 |
| Calendar | 2,794,810 | 5 |
| Reviews | 636,496 | 6 |

## 5. Machine Learning Modules

### Price Prediction
- Algorithm: Random Forest Regression
- Predicts estimated nightly property prices.

### Superhost Classification
- Algorithms: Logistic Regression and Random Forest
- Predicts whether a host is likely to be a Superhost.

### Property Clustering
- Algorithms: KMeans and Hierarchical Clustering
- PCA for dimensionality reduction.
- Identifies property segments.

### Amenity Analysis
- Algorithm: Apriori Association Rule Mining
- Identifies frequently occurring amenity combinations.

### Guest Review Analysis
- TF-IDF
- CountVectorizer
- LDA Topic Modeling
- VADER Sentiment Analysis

## 6. Dashboard Features

1. Market Overview
2. Neighbourhood Analytics
3. Room Type Analytics
4. Price Prediction
5. Superhost Prediction
6. Property Clustering
7. Amenities Analysis
8. Guest Review Analysis

## 7. Market Overview Results

| Metric | Value |
|---|---:|
| Total Properties | 7,657 |
| Average Price | $276.99 |
| Median Price | $225 |
| Average Rating | 4.81 |
| Neighbourhoods | 87 |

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

```bash
pip install -r requirements.txt
uvicorn api.main:app --reload --port 8000
```

API Documentation:

http://127.0.0.1:8000/docs

## 10. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

## 11. Run Using Docker

Build Docker image:

```bash
docker build -t airbnb-intelligence .
```

Run container:

```bash
docker run -d --name airbnb-container -p 8000:8000 airbnb-intelligence
```

Check running containers:

```bash
docker ps
```

## 12. MLflow Tracking

MLflow is used to track machine learning experiments, model parameters, and evaluation metrics.

Start MLflow UI:

```bash
mlflow ui --port 5000
```

Open:

http://127.0.0.1:5000

## 13. CI/CD

GitHub Actions is used to automate project testing and continuous integration.

## 14. Deployment

**GitHub Repository:**  
https://github.com/padmagangireddy612-code/Airbnb-Intelligence

**Frontend:**  
https://airbnb-intelligence-1.onrender.com

**Backend:**  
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

---

**Developed as an end-to-end Data Science and Machine Learning project.**
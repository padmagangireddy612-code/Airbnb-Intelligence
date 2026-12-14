
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://airbnb-intelligence.onrender.com";

const menuItems = [
  { id: "overview", label: "Overview" },
  { id: "neighbourhoods", label: "Neighbourhoods" },
  { id: "room-types", label: "Room Types" },
  { id: "price", label: "Price Prediction" },
  { id: "superhost", label: "Superhost" },
  { id: "clustering", label: "Clustering" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Review Analysis" },
];

const pageDetails = {
  superhost: {
    title: "Superhost Prediction",
    description: "Predict whether a host qualifies as a Superhost.",
  },
  clustering: {
    title: "Property Clustering",
    description: "Explore property segments identified using KMeans.",
  },
  amenities: {
    title: "Amenity Analysis",
    description: "Explore popular amenities and association rules.",
  },
};

const roomTypesList = [
  "Entire home/apt",
  "Private room",
  "Shared room",
  "Hotel room",
];

const propertyTypes = [
  "Entire guesthouse",
  "Private room in rental unit",
  "Entire rental unit",
  "Entire home",
  "Entire guest suite",
  "Entire cottage",
  "Private room in home",
  "Entire bungalow",
  "Private room in cottage",
  "Room in hotel",
  "Entire condo",
  "Private room",
  "Private room in bungalow",
  "Entire townhouse",
  "Private room in townhouse",
  "Private room in guest suite",
  "Private room in bed and breakfast",
  "Private room in boat",
  "Castle",
  "Private room in condo",
  "Entire loft",
  "Private room in treehouse",
  "Entire cabin",
  "Entire place",
  "Tiny home",
  "Entire serviced apartment",
  "Camper/RV",
  "Private room in hostel",
  "Private room in tiny home",
  "Shared room in hostel",
  "Private room in serviced apartment",
  "Room in boutique hotel",
  "Private room in resort",
  "Private room in villa",
  "Room in aparthotel",
  "Shared room in bed and breakfast",
  "Houseboat",
  "Entire villa",
  "Farm stay",
  "Entire vacation home",
  "Private room in loft",
  "Private room in guesthouse",
  "Boat",
  "Dome",
  "Treehouse",
  "Barn",
  "Shared room in loft",
  "Shared room in home",
  "Shipping container",
  "Shared room in townhouse",
  "Shared room in rental unit",
];

const neighbourhoodsList = [
  "Wallingford",
  "Georgetown",
  "Whittier Heights",
  "Eastlake",
  "Fremont",
  "Portage Bay",
  "Crown Hill",
  "Columbia City",
  "Lawton Park",
  "Alki",
  "Phinney Ridge",
  "First Hill",
  "Broadway",
  "Stevens",
  "North Admiral",
  "International District",
  "Green Lake",
  "North Beacon Hill",
  "Greenwood",
  "Cedar Park",
  "Mount Baker",
  "Mann",
  "Genesee",
  "Ravenna",
  "Belltown",
  "University District",
  "South Delridge",
  "Broadview",
  "North Queen Anne",
  "Harrison/Denny-Blaine",
  "Maple Leaf",
  "East Queen Anne",
  "Atlantic",
  "West Woodland",
  "Rainier Beach",
  "Madison Park",
  "Fauntleroy",
  "West Queen Anne",
  "Madrona",
  "Loyal Heights",
  "Haller Lake",
  "Dunlap",
  "Leschi",
  "Seward Park",
  "Adams",
  "North Beach/Blue Ridge",
  "North Delridge",
  "Bryant",
  "Brighton",
  "Pioneer Square",
  "Pike-Market",
  "High Point",
  "Victory Heights",
  "Central Business District",
  "Yesler Terrace",
  "Bitter Lake",
  "Windermere",
  "Lower Queen Anne",
  "Minor",
  "Sunset Hill",
  "Seaview",
  "Roosevelt",
  "Fairmount Park",
  "Southeast Magnolia",
  "Gatewood",
  "Mid-Beacon Hill",
  "Briarcliff",
  "Montlake",
  "North College Park",
  "Olympic Hills",
  "Wedgwood",
  "Riverview",
  "South Lake Union",
  "Pinehurst",
  "Rainier View",
  "Meadowbrook",
  "Matthews Beach",
  "South Beacon Hill",
  "Laurelhurst",
  "South Park",
  "Interbay",
  "View Ridge",
  "Highland Park",
  "Arbor Heights",
  "Roxhill",
  "Westlake",
  "Holly Park",
];

const initialPriceForm = {
  accommodates: 2,
  bedrooms: 1,
  beds: 1,
  minimum_nights: 1,
  maximum_nights: 30,
  host_listings_count: 1,
  availability_365: 180,
  number_of_reviews: 10,
  review_scores_rating: "",
  room_type: "Entire home/apt",
  property_type: "Entire rental unit",
  neighbourhood_cleansed: "Wallingford",
};
const initialClusterForm = {
  price: 250,
  accommodates: 4,
  bedrooms: 2,
  beds: 2,
  minimum_nights: 2,
  number_of_reviews: 25,
  review_scores_rating: 4.8,
  availability_365: 200,
  room_type: "Entire home/apt",
  property_type: "Entire rental unit",
  host_is_superhost: "true",
};

function App() {
  const [activePage, setActivePage] = useState("overview");

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [reviews, setReviews] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const [neighbourhoods, setNeighbourhoods] = useState(null);
  const [neighbourhoodLoading, setNeighbourhoodLoading] = useState(false);
  const [neighbourhoodError, setNeighbourhoodError] = useState("");
  const [neighbourhoodAttempt, setNeighbourhoodAttempt] = useState(0);

  const [roomTypes, setRoomTypes] = useState(null);
  const [roomTypeLoading, setRoomTypeLoading] = useState(false);
  const [roomTypeError, setRoomTypeError] = useState("");

  // Price prediction states
  const [priceForm, setPriceForm] = useState(initialPriceForm);
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceError, setPriceError] = useState("");
  const [priceResult, setPriceResult] = useState(null);

  // Superhost prediction states
  const [superhostLoading, setSuperhostLoading] = useState(false);
  const [superhostError, setSuperhostError] = useState("");
  const [superhostResult, setSuperhostResult] = useState(null);

  // Clustering prediction states
const [clusterForm, setClusterForm] = useState(initialClusterForm);
const [clusterLoading, setClusterLoading] = useState(false);
const [clusterError, setClusterError] = useState("");
const [clusterResult, setClusterResult] = useState(null);
const [amenitiesData, setAmenitiesData] = useState(null);
const [amenitiesLoading, setAmenitiesLoading] = useState(false);
const [amenitiesError, setAmenitiesError] = useState("");
  // Fetch overview data
  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await fetch(`${API_URL}/api/market/overview`)

        if (!response.ok) {
          throw new Error("Unable to fetch dashboard data");
        }

        const data = await response.json();
        setOverview(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);
// Fetch Amenities data when Amenities page opens
useEffect(() => {
  if (activePage !== "amenities" || amenitiesData) return;

  fetchAmenities();
}, [activePage, amenitiesData]);
  // Fetch neighbourhood data
  useEffect(() => {
    if (activePage !== "neighbourhoods" || neighbourhoods) return;

    const fetchNeighbourhoods = async () => {
      setNeighbourhoodLoading(true);
      setNeighbourhoodError("");

      try {
        const response = await fetch(`${API_URL}/api/market/neighbourhoods`)

        if (!response.ok) {
          throw new Error("Unable to load neighbourhood data");
        }

        const data = await response.json();
        setNeighbourhoods(data);
      } catch (err) {
        setNeighbourhoodError(err.message);
      } finally {
        setNeighbourhoodLoading(false);
      }
    };

    fetchNeighbourhoods();
  }, [activePage, neighbourhoods, neighbourhoodAttempt]);

  // Fetch room type data
  useEffect(() => {
    if (activePage !== "room-types" || roomTypes) return;

    const fetchRoomTypes = async () => {
      setRoomTypeLoading(true);
      setRoomTypeError("");

      try {
        const response = await fetch(`${API_URL}/api/market/room-types`);

        if (!response.ok) {
          throw new Error("Unable to load room type data");
        }

        const data = await response.json();
        setRoomTypes(data);
      } catch (err) {
        setRoomTypeError(err.message);
      } finally {
        setRoomTypeLoading(false);
      }
    };

    fetchRoomTypes();
  }, [activePage, roomTypes]);

  // Fetch review data
  useEffect(() => {
    if (activePage !== "reviews" || reviews) return;

    const fetchReviews = async () => {
      setReviewLoading(true);
      setReviewError("");

      try {
        const response = await fetch(`${API_URL}/api/market/reviews`);

        if (!response.ok) {
          throw new Error("Unable to load review analysis");
        }

        const data = await response.json();
        setReviews(data);
      } catch (err) {
        setReviewError(err.message);
      } finally {
        setReviewLoading(false);
      }
    };

    fetchReviews();
  }, [activePage, reviews]);

  // Handle form changes
  const handlePriceChange = (event) => {
    const { name, value } = event.target;

    setPriceForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPriceError("");
    setPriceResult(null);
    setSuperhostError("");
    setSuperhostResult(null);
  };

  // Prepare prediction payload
  const createPredictionPayload = () => ({
    ...priceForm,
    accommodates: Number(priceForm.accommodates),
    bedrooms: Number(priceForm.bedrooms),
    beds: Number(priceForm.beds),
    minimum_nights: Number(priceForm.minimum_nights),
    maximum_nights: Number(priceForm.maximum_nights),
    host_listings_count: Number(priceForm.host_listings_count),
    availability_365: Number(priceForm.availability_365),
    number_of_reviews: Number(priceForm.number_of_reviews),
    review_scores_rating:
      priceForm.review_scores_rating === ""
        ? null
        : Number(priceForm.review_scores_rating),
  });

  // Submit Price Prediction
  const handlePriceSubmit = async (event) => {
    event.preventDefault();

    setPriceLoading(true);
    setPriceError("");
    setPriceResult(null);

    try {
      const response = await fetch(`${API_URL}/api/predict/price`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(createPredictionPayload()),
      });

      const responseText = await response.text();

      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("Server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data.detail || "Price prediction failed.");
      }

      setPriceResult(data);
    } catch (err) {
      setPriceError(err.message);
    } finally {
      setPriceLoading(false);
    }
  };

  // Submit Superhost Prediction
  const handleSuperhostSubmit = async (event) => {
    event.preventDefault();

    setSuperhostLoading(true);
    setSuperhostError("");
    setSuperhostResult(null);

    try {
      const response = await fetch(`${API_URL}/api/predict/superhost`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(createPredictionPayload()),
      });

      const responseText = await response.text();

      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("Server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data.detail || "Superhost prediction failed.");
      }

      setSuperhostResult(data);
    } catch (err) {
      setSuperhostError(err.message);
    } finally {
      setSuperhostLoading(false);
    }
  };
// Fetch Amenities Data
const fetchAmenities = async () => {
  setAmenitiesLoading(true);
  setAmenitiesError("");

  try {
    const response = await fetch(`${API_URL}/api/market/amenities`)

    if (!response.ok) {
      throw new Error("Failed to load amenities data");
    }

    const data = await response.json();

    setAmenitiesData(data);
  } catch (error) {
    setAmenitiesError(error.message);
  } finally {
    setAmenitiesLoading(false);
  }
};
  // Handle clustering form changes
  const handleClusterChange = (event) => {
    const { name, value } = event.target;

    setClusterForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setClusterError("");
    setClusterResult(null);
  };

  // Submit clustering prediction
  const handleClusterSubmit = async (event) => {
    event.preventDefault();

    setClusterLoading(true);
    setClusterError("");
    setClusterResult(null);

    const payload = {
      ...clusterForm,
      price: Number(clusterForm.price),
      accommodates: Number(clusterForm.accommodates),
      bedrooms: Number(clusterForm.bedrooms),
      beds: Number(clusterForm.beds),
      minimum_nights: Number(clusterForm.minimum_nights),
      number_of_reviews: Number(clusterForm.number_of_reviews),
      review_scores_rating:
        clusterForm.review_scores_rating === ""
          ? null
          : Number(clusterForm.review_scores_rating),
      availability_365: Number(clusterForm.availability_365),
      host_is_superhost: clusterForm.host_is_superhost === "true",
    };

    try {
      const response = await fetch(`${API_URL}/api/predict/cluster`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();

let data = {};

try {
  data = responseText ? JSON.parse(responseText) : {};
} catch {
  throw new Error("Server returned an invalid response. Please try again.");
}

if (!response.ok) {
  throw new Error(
    data.detail || "Clustering prediction failed."
  );
}

if (!responseText) {
  throw new Error("Server returned an empty response. Please try again.");
}

      setClusterResult(data);
    } catch (err) {
      setClusterError(err.message);
    } finally {
      setClusterLoading(false);
    }
  };

  // Overview page
  const renderOverview = () => (
    <>
      <section className="welcome">
        <h2>Welcome to Airbnb Intelligence</h2>
        <p>
          Explore property prices, neighbourhood trends,
          Superhost predictions, property clusters,
          amenities and guest review insights.
        </p>
      </section>

      <section className="stats">
        {loading ? (
          <p>Loading dashboard data...</p>
        ) : error ? (
          <p style={{ color: "red" }}>Error: {error}</p>
        ) : overview ? (
          <>
            <div className="stat-card">
              <p>Total Properties</p>
              <h2>
                {Number(overview.total_properties).toLocaleString()}
              </h2>
            </div>

            <div className="stat-card">
              <p>Average Price</p>
              <h2>${Number(overview.average_price).toFixed(2)}</h2>
            </div>

            <div className="stat-card">
              <p>Median Price</p>
              <h2>${Number(overview.median_price).toFixed(2)}</h2>
            </div>

            <div className="stat-card">
              <p>Average Rating</p>
              <h2>{Number(overview.average_rating).toFixed(2)}</h2>
            </div>
          </>
        ) : null}
      </section>

      <section className="section-grid">
        {menuItems.slice(1).map((item) => (
          <div
            className="feature-card"
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{ cursor: "pointer" }}
          >
            <h3>
              {item.id === "reviews"
                ? "Review Analysis"
                : item.id === "neighbourhoods"
                  ? "Neighbourhood Analytics"
                  : item.id === "room-types"
                    ? "Room Type Analytics"
                    : item.id === "price"
                      ? "Price Prediction"
                      : pageDetails[item.id].title}
            </h3>

            <p>
              {item.id === "reviews"
                ? "Explore guest review sentiment, common words and topics."
                : item.id === "neighbourhoods"
                  ? "Explore property prices across Seattle neighbourhoods."
                  : item.id === "room-types"
                    ? "Compare listings and prices by room type."
                    : item.id === "price"
                      ? "Predict nightly rental prices using property details."
                      : pageDetails[item.id].description}
            </p>
          </div>
        ))}
      </section>
    </>
  );

  // Neighbourhood Analytics
  const renderNeighbourhoods = () => {
    if (neighbourhoodLoading) {
      return <p>Loading neighbourhood analytics...</p>;
    }

    if (neighbourhoodError) {
      return (
        <section className="feature-card">
          <h3>Unable to load neighbourhoods</h3>
          <p style={{ color: "red" }}>{neighbourhoodError}</p>
          <button
            onClick={() => setNeighbourhoodAttempt((prev) => prev + 1)}
          >
            Try Again
          </button>
        </section>
      );
    }

    if (!neighbourhoods || neighbourhoods.length === 0) {
      return <p>No neighbourhood data available.</p>;
    }

    const sortedData = [...neighbourhoods].sort(
      (a, b) => Number(b.average_price) - Number(a.average_price)
    );

    const topTen = sortedData.slice(0, 10);

    const maxPrice = Math.max(
      ...topTen.map((item) =>
        Math.max(Number(item.average_price), Number(item.median_price))
      ),
      1
    );

    const totalListings = neighbourhoods.reduce(
      (total, item) => total + Number(item.property_count || 0),
      0
    );

    return (
      <>
        <section className="welcome">
          <h2>Seattle Neighbourhood Analytics</h2>
          <p>
            Compare Airbnb property counts, average prices and median
            prices across Seattle neighbourhoods.
          </p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Neighbourhoods Returned</p>
            <h2>{neighbourhoods.length}</h2>
          </div>

          <div className="stat-card">
            <p>Listings in Returned Data</p>
            <h2>{totalListings.toLocaleString()}</h2>
          </div>

          <div className="stat-card">
            <p>Highest Average Price</p>
            <h2>${Number(sortedData[0].average_price).toFixed(2)}</h2>
            <p>{sortedData[0].neighbourhood_cleansed}</p>
          </div>
        </section>

        <section className="feature-card neighbourhood-section">
          <h3>Top 10 Neighbourhoods by Average Price</h3>
          <p className="section-description">
            Average nightly price compared with median nightly price (USD).
          </p>

          <div className="neighbourhood-legend">
            <span><i className="average-legend" /> Average Price</span>
            <span><i className="median-legend" /> Median Price</span>
          </div>

          <div className="neighbourhood-chart">
            {topTen.map((item) => (
              <div
                className="neighbourhood-chart-row"
                key={item.neighbourhood_cleansed}
              >
                <div className="neighbourhood-name">
                  {item.neighbourhood_cleansed}
                </div>

                <div className="neighbourhood-bars">
                  <div className="neighbourhood-bar-line">
                    <div
                      className="neighbourhood-bar average-bar"
                      style={{
                        width: `${
                          (Number(item.average_price) / maxPrice) * 100
                        }%`,
                      }}
                    />
                    <strong>
                      ${Number(item.average_price).toFixed(2)}
                    </strong>
                  </div>

                  <div className="neighbourhood-bar-line">
                    <div
                      className="neighbourhood-bar median-bar"
                      style={{
                        width: `${
                          (Number(item.median_price) / maxPrice) * 100
                        }%`,
                      }}
                    />
                    <strong>
                      ${Number(item.median_price).toFixed(2)}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="feature-card neighbourhood-section">
          <h3>Neighbourhood Price Details</h3>
          <p className="section-description">
            Property counts and price statistics for all neighbourhoods
            returned by the API.
          </p>

          <div className="table-container">
            <table className="review-table">
              <thead>
                <tr>
                  <th>Neighbourhood</th>
                  <th>Property Count</th>
                  <th>Average Price</th>
                  <th>Median Price</th>
                </tr>
              </thead>

              <tbody>
                {sortedData.map((item) => (
                  <tr key={item.neighbourhood_cleansed}>
                    <td>{item.neighbourhood_cleansed}</td>
                    <td>{Number(item.property_count).toLocaleString()}</td>
                    <td>${Number(item.average_price).toFixed(2)}</td>
                    <td>${Number(item.median_price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </>
    );
  };

  // Room Type Analytics
  const renderRoomTypes = () => {
    if (roomTypeLoading) {
      return <p>Loading room type analytics...</p>;
    }

    if (roomTypeError) {
      return (
        <section className="feature-card">
          <h3>Unable to load room types</h3>
          <p style={{ color: "red" }}>{roomTypeError}</p>
          <button onClick={() => setRoomTypes(null)}>
            Try Again
          </button>
        </section>
      );
    }

    if (!roomTypes || roomTypes.length === 0) {
      return <p>No room type data available.</p>;
    }

    const sortedTypes = [...roomTypes].sort(
      (a, b) => Number(b.average_price) - Number(a.average_price)
    );

    const totalListings = roomTypes.reduce(
      (total, item) => total + Number(item.property_count || 0),
      0
    );

    const highestPrice = sortedTypes[0];

    const maxPrice = Math.max(
      ...sortedTypes.map((item) => Number(item.average_price)),
      1
    );

    return (
      <>
        <section className="welcome">
          <h2>Seattle Room Type Analytics</h2>
          <p>
            Compare Airbnb listings and average nightly prices
            across different room categories in Seattle.
          </p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Total Listings</p>
            <h2>{totalListings.toLocaleString()}</h2>
          </div>

          <div className="stat-card">
            <p>Room Categories</p>
            <h2>{roomTypes.length}</h2>
          </div>

          <div className="stat-card">
            <p>Highest Average Price</p>
            <h2>${Number(highestPrice.average_price).toFixed(2)}</h2>
            <p>{highestPrice.room_type}</p>
          </div>
        </section>

        <section className="feature-card room-type-section">
          <h3>Average Price by Room Type</h3>
          <p className="section-description">
            Compare average nightly rental prices in USD.
          </p>

          <div className="room-type-chart">
            {sortedTypes.map((item) => (
              <div className="room-type-row" key={item.room_type}>
                <div className="room-type-name">{item.room_type}</div>

                <div className="room-type-bar-area">
                  <div
                    className="room-type-bar"
                    style={{
                      width: `${
                        (Number(item.average_price) / maxPrice) * 100
                      }%`,
                    }}
                  />
                  <strong>
                    ${Number(item.average_price).toFixed(2)}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="feature-card room-type-section">
          <h3>Room Type Details</h3>
          <p className="section-description">
            Property counts and average prices for each room category.
          </p>

          <div className="table-container">
            <table className="review-table">
              <thead>
                <tr>
                  <th>Room Type</th>
                  <th>Property Count</th>
                  <th>Average Price</th>
                </tr>
              </thead>

              <tbody>
                {sortedTypes.map((item) => (
                  <tr key={item.room_type}>
                    <td>{item.room_type}</td>
                    <td>{Number(item.property_count).toLocaleString()}</td>
                    <td>${Number(item.average_price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </>
    );
  };

  // Price Prediction page
  const renderPricePrediction = () => (
    <>
      <section className="welcome">
        <h2>Airbnb Price Prediction</h2>
        <p>
          Enter property details to estimate its nightly rental price
          using your trained Machine Learning model.
        </p>
      </section>

      <section className="feature-card price-prediction-section">
        <h3>Property Details</h3>
        <p className="section-description">
          Fill in the property information below.
        </p>

        <form onSubmit={handlePriceSubmit} className="price-form">
          <div className="price-form-grid">
            <label>
              Accommodates (guests)
              <input
                type="number"
                name="accommodates"
                min="1"
                value={priceForm.accommodates}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Bedrooms
              <input
                type="number"
                name="bedrooms"
                min="0"
                step="0.5"
                value={priceForm.bedrooms}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Beds
              <input
                type="number"
                name="beds"
                min="0"
                step="0.5"
                value={priceForm.beds}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Minimum Nights
              <input
                type="number"
                name="minimum_nights"
                min="1"
                value={priceForm.minimum_nights}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Maximum Nights
              <input
                type="number"
                name="maximum_nights"
                min="1"
                value={priceForm.maximum_nights}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Host Listings Count
              <input
                type="number"
                name="host_listings_count"
                min="0"
                step="1"
                value={priceForm.host_listings_count}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Availability (365 days)
              <input
                type="number"
                name="availability_365"
                min="0"
                value={priceForm.availability_365}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Number of Reviews
              <input
                type="number"
                name="number_of_reviews"
                min="0"
                value={priceForm.number_of_reviews}
                onChange={handlePriceChange}
                required
              />
            </label>

            <label>
              Review Rating (optional)
              <input
                type="number"
                name="review_scores_rating"
                min="0"
                max="100"
                step="0.01"
                placeholder="Example: 95"
                value={priceForm.review_scores_rating}
                onChange={handlePriceChange}
              />
            </label>

            <label>
              Room Type
              <select
                name="room_type"
                value={priceForm.room_type}
                onChange={handlePriceChange}
                required
              >
                {roomTypesList.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Property Type
              <select
                name="property_type"
                value={priceForm.property_type}
                onChange={handlePriceChange}
                required
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Neighbourhood
              <select
                name="neighbourhood_cleansed"
                value={priceForm.neighbourhood_cleansed}
                onChange={handlePriceChange}
                required
              >
                {neighbourhoodsList.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="predict-button"
            disabled={priceLoading}
          >
            {priceLoading ? "Predicting..." : "Predict Nightly Price"}
          </button>
        </form>

        {priceError && (
          <div className="price-error">
            <strong>Prediction Error</strong>
            <p>{priceError}</p>
          </div>
        )}

        {priceResult && (
          <div className="price-result">
            <p>Predicted Nightly Rental Price</p>
            <h2>
              ${Number(priceResult.predicted_nightly_price).toFixed(2)}
            </h2>
            <span>USD per night</span>
          </div>
        )}
      </section>
    </>
  );

  // Review Analysis
  const renderReviews = () => {
    if (reviewLoading) {
      return <p>Loading review analysis...</p>;
    }

    if (reviewError) {
      return (
        <div className="feature-card">
          <h3>Unable to load reviews</h3>
          <p style={{ color: "red" }}>{reviewError}</p>
          <button onClick={() => setReviews(null)}>
            Try Again
          </button>
        </div>
      );
    }

    if (!reviews) {
      return <p>No review data available.</p>;
    }

    const sentimentData = reviews.sentiment_distribution || [];
    const topics = reviews.lda_topics || [];
    const commonWords = reviews.common_review_words || [];
    const listingSummary = reviews.listing_sentiment_summary || [];

    const maxWordFrequency = Math.max(
      ...commonWords.map((item) => item.frequency || 0),
      1
    );

    return (
      <>
        <section className="welcome">
          <h2>Guest Review Analysis</h2>
          <p>
            Understand guest opinions using sentiment analysis,
            common words and Latent Dirichlet Allocation (LDA).
          </p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Total Reviews</p>
            <h2>
              {Number(reviews.total_reviews || 0).toLocaleString()}
            </h2>
          </div>

          <div className="stat-card">
            <p>Positive Reviews</p>
            <h2>
              {Number(
                reviews.sentiment_counts?.Positive || 0
              ).toLocaleString()}
            </h2>
          </div>

          <div className="stat-card">
            <p>Neutral Reviews</p>
            <h2>
              {Number(
                reviews.sentiment_counts?.Neutral || 0
              ).toLocaleString()}
            </h2>
          </div>

          <div className="stat-card">
            <p>Negative Reviews</p>
            <h2>
              {Number(
                reviews.sentiment_counts?.Negative || 0
              ).toLocaleString()}
            </h2>
          </div>
        </section>

        <section className="review-grid">
          <div className="feature-card">
            <h3>Sentiment Distribution</h3>

            {sentimentData.map((item) => (
              <div key={item.sentiment} className="sentiment-row">
                <div className="sentiment-heading">
                  <span>{item.sentiment}</span>
                  <strong>{item.percentage}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${item.sentiment.toLowerCase()}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <p>
                  {Number(item.review_count).toLocaleString()} reviews
                </p>
              </div>
            ))}
          </div>

          <div className="feature-card">
            <h3>Common Review Words</h3>

            {commonWords.map((item) => (
              <div className="word-row" key={item.word}>
                <span>{item.word}</span>

                <div className="word-bar-track">
                  <div
                    className="word-bar"
                    style={{
                      width: `${
                        (item.frequency / maxWordFrequency) * 100
                      }%`,
                    }}
                  />
                </div>

                <strong>
                  {Number(item.frequency).toLocaleString()}
                </strong>
              </div>
            ))}
          </div>
        </section>

        <section className="feature-card review-section">
          <h3>Discovered Review Topics (LDA)</h3>
          <p className="section-description">
            Important words identified by the topic modelling algorithm.
          </p>

          <div className="topic-grid">
            {topics.map((topic) => (
              <div className="topic-card" key={topic.topic}>
                <h4>Topic {topic.topic}</h4>
                <p>{topic.top_words}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="feature-card review-section">
          <h3>Listing Sentiment Summary</h3>
          <p className="section-description">
            Sentiment statistics for individual Airbnb listings.
          </p>

          <div className="table-container">
            <table className="review-table">
              <thead>
                <tr>
                  <th>Listing ID</th>
                  <th>Total Reviews</th>
                  <th>Positive</th>
                  <th>Negative</th>
                  <th>Neutral</th>
                  <th>Avg. Compound</th>
                </tr>
              </thead>

              <tbody>
                {listingSummary.map((item) => (
                  <tr key={item.listing_id}>
                    <td>{item.listing_id}</td>
                    <td>{item.total_reviews}</td>
                    <td>{item.positive_reviews}</td>
                    <td>{item.negative_reviews}</td>
                    <td>{item.neutral_reviews}</td>
                    <td>
                      {Number(item.average_compound).toFixed(3)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </>
    );
  };

  // Superhost Prediction page
  const renderSuperhostPrediction = () => (
    <>
      <section className="welcome">
        <h2>Airbnb Superhost Prediction</h2>
        <p>
          Predict whether a host is likely to be a Superhost
          using property details and your trained ML model.
        </p>
      </section>

      <section className="feature-card price-prediction-section">
        <h3>Property Details</h3>
        <p className="section-description">
          Enter the property details to predict Superhost status.
        </p>

        <form onSubmit={handleSuperhostSubmit} className="price-form">
          <div className="price-form-grid">
            {[
              ["accommodates", "Accommodates (guests)", 1],
              ["bedrooms", "Bedrooms", 0],
              ["beds", "Beds", 0],
              ["minimum_nights", "Minimum Nights", 1],
              ["maximum_nights", "Maximum Nights", 1],
              ["host_listings_count", "Host Listings Count", 0],
              ["availability_365", "Availability (365 days)", 0],
              ["number_of_reviews", "Number of Reviews", 0],
              ["review_scores_rating", "Review Rating (optional)", 0],
            ].map(([name, label, min]) => (
              <label key={name}>
                {label}
                <input
                  type="number"
                  name={name}
                  min={min}
                  step={
                    name === "bedrooms" || name === "beds"
                      ? "0.5"
                      : "any"
                  }
                  value={priceForm[name]}
                  onChange={handlePriceChange}
                  placeholder={
                    name === "review_scores_rating" ? "Example: 95" : ""
                  }
                  required={name !== "review_scores_rating"}
                />
              </label>
            ))}

            <label>
              Room Type
              <select
                name="room_type"
                value={priceForm.room_type}
                onChange={handlePriceChange}
                required
              >
                {roomTypesList.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Property Type
              <select
                name="property_type"
                value={priceForm.property_type}
                onChange={handlePriceChange}
                required
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Neighbourhood
              <select
                name="neighbourhood_cleansed"
                value={priceForm.neighbourhood_cleansed}
                onChange={handlePriceChange}
                required
              >
                {neighbourhoodsList.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="predict-button"
            disabled={superhostLoading}
          >
            {superhostLoading
              ? "Predicting..."
              : "Predict Superhost Status"}
          </button>
        </form>

        {superhostError && (
          <div className="price-error">
            <strong>Prediction Error</strong>
            <p>{superhostError}</p>
          </div>
        )}

        {superhostResult && (
          <div className="price-result">
            <p>Superhost Prediction</p>
            <h2>{superhostResult.result}</h2>
            <p>
              Superhost Probability:{" "}
              {superhostResult.superhost_probability}%
            </p>
          </div>
        )}
      </section>
    </>
  );

  // Main dashboard layout
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Airbnb Intelligence</h2>
          <p>Seattle Analytics</p>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Airbnb Property & Market Intelligence</h1>
            <p>Seattle Property Analytics Dashboard</p>
          </div>

          <span className="dashboard-tag">ML Platform</span>
        </header>

        <div className="dashboard-content">
          {activePage === "overview" && renderOverview()}

          {activePage === "neighbourhoods" && renderNeighbourhoods()}

          {activePage === "room-types" && renderRoomTypes()}

          {activePage === "price" && renderPricePrediction()}

          {activePage === "superhost" && renderSuperhostPrediction()}
          {activePage === "clustering" && (
  <>
    <section className="welcome">
      <h2>Property Clustering</h2>
      <p>
        Analyze Airbnb properties and identify their segments
        using the trained KMeans model.
      </p>
    </section>

    <section className="stats">
      <div className="stat-card">
        <p>Total Clusters</p>
        <h2>2</h2>
      </div>

      <div className="stat-card">
        <p>Algorithm</p>
        <h2>KMeans</h2>
      </div>

      <div className="stat-card">
       <p>Silhouette Score</p>
       <h2>0.2524</h2>
      </div>
    </section>

    <section className="feature-card">
      <h3>Property Details</h3>
      <p>Enter property details to identify its cluster.</p>

      <form onSubmit={handleClusterSubmit} className="price-form">
        <div className="price-form-grid">
          {[
            ["price", "Nightly Price"],
            ["accommodates", "Accommodates"],
            ["bedrooms", "Bedrooms"],
            ["beds", "Beds"],
            ["minimum_nights", "Minimum Nights"],
            ["number_of_reviews", "Number of Reviews"],
            ["review_scores_rating", "Review Rating"],
            ["availability_365", "Availability (365 days)"],
          ].map(([name, label]) => (
            <label key={name}>
              {label}
              <input
                type="number"
                name={name}
                value={clusterForm[name]}
                onChange={handleClusterChange}
                required={name !== "review_scores_rating"}
              />
            </label>
          ))}

          <label>
            Room Type
            <select
              name="room_type"
              value={clusterForm.room_type}
              onChange={handleClusterChange}
            >
              {roomTypesList.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            Property Type
            <select
              name="property_type"
              value={clusterForm.property_type}
              onChange={handleClusterChange}
            >
              {propertyTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            Is Host a Superhost?
            <select
              name="host_is_superhost"
              value={clusterForm.host_is_superhost}
              onChange={handleClusterChange}
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </label>
        </div>

        <button type="submit" disabled={clusterLoading}>
          {clusterLoading ? "Analyzing..." : "Predict Property Cluster"}
        </button>
      </form>

      {clusterError && (
        <p className="price-error">{clusterError}</p>
      )}

      {clusterResult && (
        <div className="price-result">
          <h2>Cluster {clusterResult.cluster_id}</h2>
          <p>Total Clusters: {clusterResult.total_clusters}</p>
          <p>Algorithm: {clusterResult.model}</p>
        </div>
      )}
    </section>
  </>
)}

          {activePage === "reviews" && renderReviews()}

         {activePage === "amenities" && (
  <>
    <section className="welcome">
      <h2>Amenities Analysis</h2>
      <p>
        Explore popular amenities and combinations across Seattle Airbnb properties.
      </p>
    </section>

    {amenitiesLoading && <p>Loading amenities data...</p>}

    {amenitiesError && (
      <div className="price-error">{amenitiesError}</div>
    )}

    {amenitiesData && (
      <>
        <section className="feature-card">
          <h3>Frequent Amenity Combinations</h3>

          {amenitiesData.frequent_itemsets?.length > 0 ? (
            amenitiesData.frequent_itemsets.map((item, index) => (
              <div className="stat-card" key={index}>
                <h4>{item.amenities?.join(", ") || "Amenity combination"}</h4>
                <p>
                  Support: {(item.support * 100).toFixed(2)}%
                </p>
              </div>
            ))
          ) : (
            <p>No frequent itemsets available.</p>
          )}
        </section>

        <section className="feature-card">
          <h3>Association Rules</h3>

          {amenitiesData.association_rules?.length > 0 ? (
            amenitiesData.association_rules.map((rule, index) => (
              <div className="stat-card" key={index}>
                <h4>
                  {rule.antecedents?.join(", ")} →{" "}
                  {rule.consequents?.join(", ")}
                </h4>
                <p>Confidence: {(rule.confidence * 100).toFixed(2)}%</p>
                <p>Lift: {Number(rule.lift).toFixed(2)}</p>
              </div>
            ))
          ) : (
            <p>No association rules available.</p>
          )}
        </section>

        <section className="feature-card">
          <h3>Strong Association Rules</h3>

          {amenitiesData.strong_rules?.length > 0 ? (
            amenitiesData.strong_rules.map((rule, index) => (
              <div className="stat-card" key={index}>
                <h4>
                  {rule.antecedents?.join(", ")} →{" "}
                  {rule.consequents?.join(", ")}
                </h4>
                <p>Confidence: {(rule.confidence * 100).toFixed(2)}%</p>
                <p>Lift: {Number(rule.lift).toFixed(2)}</p>
              </div>
            ))
          ) : (
            <p>No strong rules available.</p>
          )}
        </section>
      </>
    )}
  </>
)}
        </div>
      </main>
    </div>
  );
}

export default App;

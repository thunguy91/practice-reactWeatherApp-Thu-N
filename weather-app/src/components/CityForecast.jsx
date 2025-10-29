// Component to display the forecast for the selected city.
// 1. The component receives the selected city as a prop.
// 2. Use useEffect to simulate fetching the weather data for the selected city.
// 3. Use useRef to scroll to the detailed weather section when a "View Details" button is clicked.


import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';


function CityForecast({ city }) {
   const weatherData = {
    NewYork: {
      summary: "Sunny, 25°C",
      details: "Clear skies throughout the day with mild temperatures.",
    },
    London: {
      summary: "Cloudy, 18°C",
      details: "Overcast with occasional light rain in the afternoon.",
    },
    Tokyo: {
      summary: "Rainy, 22°C",
      details: "Continuous rain expected throughout the day.",
    },
  };

  const [forecast, setForecast] = useState(null);
  const [showDetails, setShowDetails] = useState(false); // Track if details are visible, set to false first
  const detailsRef = useRef(null);

  useEffect(() => {
    if (city) {
      setForecast(weatherData[city]);
      setShowDetails(false); // Resets details when a new city is selected
    } else {
      setForecast(null);
    }
  }, [city]);

  const handleViewDetails = () => {
    setShowDetails(true); // Shows the details
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // Delay to make sure its rendered first before scrolling
  };

  if (!city || !forecast) {
    return (
      <div>
        <p>Select a city to view the forecast.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>{city}</h3>
      <p>{forecast.summary}</p>

      <button onClick={handleViewDetails}>View Details</button>
      <button onClick={() => setForecast(null)}>Clear City</button> {/*Clears forecast when button is clicked*/}

      {/* Only shows this after clicking "View Details" button */}
      {showDetails && (
        <div ref={detailsRef}>
          <p>{forecast.details}</p>
        </div>
      )}
    </div>
  );
}

export default CityForecast;
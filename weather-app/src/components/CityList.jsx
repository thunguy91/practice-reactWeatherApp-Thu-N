//Component to list cities and handle user selection.
import { useState } from 'react';
import React from 'react'
import CityForecast from './CityForecast';

function CityList() {
     const [currentCity, setCurrentCity] = useState(null);
    
      return ( 
      <>
        <div>
          <h2>Cities:</h2>
          <ul>
            <li onClick={() => setCurrentCity('NewYork')}>New York</li>
            <li onClick={() => setCurrentCity('London')}>London</li>
            <li onClick={() => setCurrentCity('Tokyo')}>Tokyo</li>
            {console.log(currentCity)}
          </ul>

          <CityForecast city={currentCity}/>
        </div>
      </>
      )
}

export default CityList;
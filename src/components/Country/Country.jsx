import React, { useState } from 'react'
import './Country.css'

const Country = ({country,handleVisitedCountries,handleVisitedFlags}) => {
    // console.log(country)
    const [visited,setVisited] = useState(false)
    const handleVisited =()=>{
        setVisited(!visited)
        handleVisitedCountries(country);
    }
  return (
    <div className={`country ${visited && "visited-country"}`}>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h2>{country.name.common}</h2>
        <p>Area: {country.area.area} {country.area.area>300000?"Big country":"Small country"}</p>
        <button onClick={handleVisited}>{visited? "Visited":"Not Visited"}</button>
        <button onClick={()=>{handleVisitedFlags(country.flags.flags.png)}}>Add Flag</button>
    </div>
  )
}

export default Country
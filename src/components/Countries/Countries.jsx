import React, { use, useState } from 'react'
import Country from '../Country/Country'
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise)
    const countries = countriesData.countries;

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);
    const handleVisitedCountries = (country) => {

        visitedCountries.includes(country.name.common) ? setVisitedCountries([...removeCountry(visitedCountries,country.name.common)]): setVisitedCountries([...visitedCountries, country.name.common])
    }


    const removeCountry = (list,item)=>{
        let index = list.indexOf(item);
        if(index>-1){
            list.splice(index,1);
        }
        return list;
    }
    const handleVisitedFlags = (flags) => {
        visitedFlags.includes(flags) || setVisitedFlags([...visitedFlags, flags])
    }
    // console.log(countries)
    return (
        <>
            <h2>Total Countries: {countries.length}</h2>
            <h2>Total visited Countries {visitedCountries.length}</h2>
            <ol>
                {visitedCountries.map(visitedCountry => <li >{visitedCountry}</li>)}
            </ol>
            <div className='visited-img-list'>

                {visitedFlags.map(flag => <img className='visited-flag' src={flag} alt="" />)}

            </div>
            <div className='countries'>{countries.map(country => <Country key={country.ccn3.ccn3} country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedFlags={handleVisitedFlags}></Country>)}</div>

        </>
    )
}

export default Countries
import { createContext, useContext } from "react";

const locationContext = createContext({
    lonLat: {
        lon: 88.36,
        lat: 22.57,
        locationName: "kolkata"
    },
    location: [
        {
            lon: 88.36,
            lat: 22.57,
            locationName: "kolkata"
        }
    ],
    currnetWeather: {},
    currnetAQI: {},
    savePreLocation: ()=>{},
    setLonLat:()=>{},
    saveCurrnetWeather: ()=>{},
    saveCurrnetAQI: ()=>{},
})


const useCallLocation = ()=>{
    return useContext(locationContext)
}


export { locationContext, useCallLocation }
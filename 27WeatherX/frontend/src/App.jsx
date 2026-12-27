import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { locationContext } from "./contexts/locationContext.js"
import Layout from "./utils/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx"
import Setting from "./pages/Setting.jsx"
import Search from "./pages/Search.jsx"
import ErrorPage from "./pages/ErrorPage.jsx";

const defaultLocation = {
  lon: 88.2496668,
  lat: 23.5382741,
  locationName: "Patuli",
  state: "West bengal",
  country: "India",
  pin: 713512
};

const getStoredLocation = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[
      {
        index: true,
        element: <Dashboard/>,
        errorElement: <ErrorPage/>
      },
      {
        path: "/setting",
        element: <Setting/>,
        errorElement: <ErrorPage/>
      },
      {
        path: "/search",
        element: <Search/>,
        errorElement: <ErrorPage/>
      },
    ]
  }
])

function App() {
  const [lonLat, setlonLat] = useState(
    () => getStoredLocation("currentLocation") || defaultLocation
  );
  const [location, setLocation] = useState(
    () => getStoredLocation("savedLocation") || [defaultLocation]
  );
  const [currnetWeather, setCurrnetWeather] = useState({});
  const [currnetAQI, setCurrnetAQI] = useState({});

  const setLonLat = (lon, lat, name, state, country, pin) => {
    const [locationName] = String(name).split(" ");
    const nextLocation = {
      lon: Number(lon),
      lat: Number(lat),
      locationName: locationName.charAt(0).toUpperCase() + locationName.slice(1),
      state: String(state).charAt(0).toUpperCase() + String(state).slice(1),
      country: String(country).charAt(0).toUpperCase() + String(country).slice(1),
      pin: Number(pin)
    };

    setlonLat(nextLocation);
    localStorage.setItem("currentLocation", JSON.stringify(nextLocation));
  }


  const savePreLocation = (lon, lat, name, state, country, pin) => {
    const [locationName] = String(name).split(" ");
    const newLocation = {
      lon: Number(lon),
      lat: Number(lat),
      locationName: locationName.charAt(0).toUpperCase() + locationName.slice(1),
      state: String(state).charAt(0).toUpperCase() + String(state).slice(1),
      country: String(country).charAt(0).toUpperCase() + String(country).slice(1),
      pin: Number(pin)
    };
    const nextLocations = [...location, newLocation].slice(-5);

    setLocation(nextLocations);
    localStorage.setItem("savedLocation", JSON.stringify(nextLocations));
  }

  const saveCurrnetWeather = (obj)=>{
    setCurrnetWeather(obj)
  }
  const saveCurrnetAQI = (obj)=>{
    setCurrnetAQI(obj)
  }

  return (
    <>
      <locationContext.Provider
        value={{ lonLat, location, currnetWeather, currnetAQI, saveCurrnetAQI, saveCurrnetWeather, setLonLat, setLocation, savePreLocation}}
      >
        <RouterProvider router={router}/>
      </locationContext.Provider>
    </>
  )
}

export default App

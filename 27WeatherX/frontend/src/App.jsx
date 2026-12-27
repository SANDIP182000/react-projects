import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { locationContext } from "./contexts/locationContext.js"
import Layout from "./utils/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx"
import Setting from "./pages/Setting.jsx"
import Search from "./pages/Search.jsx"
import ErrorPage from "./pages/ErrorPage.jsx";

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
    {
      lon: 88.2496668,
      lat: 23.5382741,
      locationName: "patuli",
      state: "west bengal",
      country: "india",
      pin: 713512 
    }
  );
  const [location, setLocation] = useState([
    {
      lon: 88.2496668,
      lat: 23.5382741,
      locationName: "patuli",
      state: "west bengal",
      country: "india",
      pin: 713512 
    }
  ]);
  const [currnetWeather, setCurrnetWeather] = useState({});
  const [currnetAQI, setCurrnetAQI] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("savedLocation"));

    setLocation(data)
    
  }, []);

  const setLonLat = (lon, lat, name, state, country, pin) => {
    const [ locationName ] = name.split(" ")

    setlonLat(
      {
       lon: Number(lon),
       lat: Number(lat),
       locationName: String(locationName).charAt(0).toUpperCase() + String(locationName).slice(1),
       state: String(state).charAt(0).toUpperCase() + String(state).slice(1),
       country: String(country).charAt(0).toUpperCase() + String(country).slice(1),
       pin: Number(pin)
     }
    );
  }


  const savePreLocation = (lon, lat, name, state, country, pin) => {
    const [ locationName ] = name.split(" ")

    console.log(location);
    localStorage.setItem("savedLocation", JSON.stringify(location));

    
    setLocation((pre)=>([...pre,
      {
       lon: Number(lon),
       lat: Number(lat),
       locationName: String(locationName).charAt(0).toUpperCase() + String(locationName).slice(1),
       state: String(state).charAt(0).toUpperCase() + String(state).slice(1),
       country: String(country).charAt(0).toUpperCase() + String(country).slice(1),
       pin: Number(pin)
     }
    ]));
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

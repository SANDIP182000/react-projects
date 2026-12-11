import { useContext } from 'react';
import Selection from './components/Section.jsx';
import { UseTreeView } from "./Context.jsx"

function App() {

  let { home, about, contact, order, setHome, setAbout, setContact, setOrder } = UseTreeView()


  return ( 
    <>
        <Selection name= "Home" setMethod = {setAbout} variable = {home} margin = "0px" />
        <Selection name= "About" setMethod = {setContact} variable = {about} margin = "20px" />
        <Selection name= "Contact" setMethod = {setOrder} variable = {contact} margin = "40px" />
        <Selection name= "Order"  variable = {order} margin = "65px" />
    </>
   );
}

export default App;
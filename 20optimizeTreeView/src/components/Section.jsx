import { useState, useContext, useEffect } from 'react';
import { UseTreeView } from '../Context.jsx';

function Selection({name, setMethod, variable, margin}) {
    const [sign, setSign] = useState("➕");

    let { home, about, contact, order, setHome, setAbout, setContact, setOrder } = UseTreeView()

    

    useEffect(() => {
        if (!setMethod) {
            setSign(pre=> (pre === "➕")? "" : "")
            return
        }

        if (about === false) {
            setContact( pre => false)
            setOrder( pre => false)
        }


    }, [ about, contact])

    const clickFn = ()=> {
        setSign(pre=> (pre === "➕")? "➖" : "➕") 
        setMethod(pre=> (pre === true)? false : true)

        

    }


    return ( 
        <>
            {
                variable === true ? 
                <div style={{display: "flex", flexDirection: "row", marginLeft: margin}}>
                    <h3> { name } </h3>
                    <h3 onClick={ clickFn }> {sign} </h3>
                </div> : false
            }
        </>
     );
}

export default Selection;
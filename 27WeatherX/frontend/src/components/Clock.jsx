import React,{useState, useEffect} from 'react';

function Clock() {
    const [clock, setClock] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const clockUi = setInterval(() => {
            setClock(new Date().toLocaleTimeString())
        }, 1000);

        return ()=>{clearInterval(clockUi)} 
    }, []);

    return ( 
        <>
            <h1> its <span id='clock'>{clock}</span></h1>
        </>
     );
}

export default React.memo(Clock);
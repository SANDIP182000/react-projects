import React from "react";

function Msg({value}) {
    console.log(value);
    
    return ( 
        <>
            {value.name}
        </>
     );
}

export default React.memo(Msg);
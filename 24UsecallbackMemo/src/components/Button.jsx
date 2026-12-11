import React from "react";

function Button({fn, children}) {
    console.log("this is ", children);
    console.log("-----------");
    
    
    return ( 
        <>
            <button onClick={fn}>
                {children}
            </button>
        </>
     );
}

export default React.memo(Button);
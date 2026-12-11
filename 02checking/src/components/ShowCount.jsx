import React from "react";

function ShowCount({count}) {
    console.log("this is ", count);

    return ( 
        <>
            the count is {count}
        </>
     );
}

export default React.memo(ShowCount);
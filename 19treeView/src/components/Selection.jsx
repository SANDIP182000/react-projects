import { useState } from 'react';

function Selection() {
    const [btn1, setbtn1] = useState("➕");
    const [isOpenBool1 , setIsOpenBool1] = useState(false);

    const [btn2, setbtn2] = useState("➕");
    const [isOpenBool2 , setIsOpenBool2] = useState(false);

    const [btn3, setbtn3] = useState("➕");



    const isOpen1 = ()=>{
        setIsOpenBool1(pre=>( pre === false ) ? true : false);
        setbtn1(pre=>( pre === "➕" ) ? "➖" : "➕" );
        // console.log(isOpenBool);
    }

    const isOpen2 = ()=>{
        setIsOpenBool2(pre=>( pre === false ) ? true : false);
        setbtn2(pre=>( pre === "➕" ) ? "➖" : "➕" );
        // console.log(isOpenBool);
    }


    
    return ( 
        <>
            <div style={{display: "flex", flexDirection: "column"}}>
                <span>
                    <h3 style={{display: "inline-block"}}>HOME</h3>
                    <h3 style={{display: "inline-block"}} onClick={isOpen1}> { btn1 } </h3>
                </span>

                {
                    (isOpenBool1 === true) ? ( 
                        <span style={{marginLeft: "30px", display: "flex", flexDirection: "column"}}>
                            <span>
                            <h3 style={{display: "inline-block"}}>ABOUT</h3>
                            <h3 style={{display: "inline-block"}} onClick={isOpen2}> { btn2 } </h3>
                            </span>

                        {(isOpenBool2 === true) ? ( 
                            <span style={{marginLeft: "30px", display: "flex", flexDirection: "column"}}>
                                <span>
                                    <h3 style={{display: "inline-block"}}>CONTACT</h3>
                                </span>
                            </span>

                            
                        ) : false}
                        </span>
                     ) : false
                }

            
            </div>
        </>
     );
}

export default Selection;
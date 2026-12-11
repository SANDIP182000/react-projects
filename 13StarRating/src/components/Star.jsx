import React, { useState } from 'react';
import "./styleStar.css";

function Star({numberOfStars = 5}) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const onClickFn = (index)=>{
        setRating(()=>index)
        console.log("rating",rating);
    }
    
    const onMouseMove = (index)=>{
        setHover(()=>index)
        console.log("hover",hover);
    }
    
    const onMouseLeaveFn = (index)=>{
        setHover(rating)
        console.log("rating",rating);
    }


    return ( 
        <div id='outer'>
        {[...Array(numberOfStars)].map((item, index)=>{
                index += 1
            return (
            <div 
            id='star'
            key={Math.floor(Math.random()*1000000)}
            className={index <= (hover || rating) ? "active" : "inactive"}
            onClick={()=>onClickFn(index)}
            onMouseMove={()=>onMouseMove(index)}
            onMouseLeave={()=>onMouseLeaveFn(index)}
            >

            </div>
            )
        })}
        </div>
     );
}

export default Star;


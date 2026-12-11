import { useState, useEffect } from 'react';
import "./style.css"

function ImageSlider() {
    const [imageIndex, setImageIndex] = useState(0);
    const [pageNum, setPageNum] = useState(2);
    const [limit, setLimit] = useState(10);
    const [data, setData] = useState([]);

    
    useEffect(() => {
        fetch(`https://picsum.photos/v2/list?page=${pageNum}&limit=${limit}`)
        .then((Response)=>{
            return Response.json()
        })
        .then((data)=>{
            setData(data)
            setImageIndex(0)

        })
    }, [ limit, pageNum]);


    const nextImage = function () {
        if (data.length === 0) return;

        setImageIndex((currentIndex) => (currentIndex + 1) % data.length);
        console.log((imageIndex + 1) % data.length);
        
        // setImageIndex((currentIndex) => currentIndex + 1);
        // console.log((imageIndex + 1));
    }

    
    const previousImage = function () {
        if (data.length === 0) return;

        setImageIndex((currentIndex) => (currentIndex - 1 + data.length) % data.length);
        console.log((imageIndex - 1 + data.length) % data.length);

        // setImageIndex((currentIndex) => currentIndex - 1);
        // console.log((imageIndex - 1));
    }

    const array = Array.from({ length: limit }, (_, index) => index);

    
    // for (let i = 1; i <= limit; i++) {
    //     array.push(i)        
    // }
    
    
    
    return ( 
        <>
            <div id='main-div'>

            <div id='image-div'>
            <button onClick={previousImage} id='left-btn' className='slide-btn'> {"<"} </button>
            <img id='image' src={ data[imageIndex]?.download_url } alt="image" />
            <button onClick={nextImage} id='right-btn' className='slide-btn'>{">"}</button>
            </div>

            <div style={{display: 'flex', flexDirection: "row"}}>
            {
                array.map((_, index)=>{
                    if (index === imageIndex) {
                        return (
                        <div key={index} style={{height: "15px", width: "15px", marginRight: "1px", borderRadius: "50%", backgroundColor: "#fff"}}> </div>
                    )}
                    return (
                        <div key={index} style={{height: "15px", width: "15px", marginRight: "1px", borderRadius: "50%", backgroundColor: "#666"}}> </div>
                    )
                })
            }
            </div>

            <h1>Author : { data[imageIndex]?.author } </h1>

            <div id='input-div'>
            <input onChange={(e)=> setPageNum(e.target.value)} id='input' type="text" placeholder='page numbers'/>
            <input onChange={(e)=> setLimit(e.target.value)} id='input' type="text" placeholder='limit'/>
            </div>

            </div>
        </>
     );
}

export default ImageSlider;


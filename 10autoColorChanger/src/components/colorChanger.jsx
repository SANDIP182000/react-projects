import {useState, useEffect} from 'react';
import "./CC_style.css";

function ColorChanger() {
    const [color, setColor] = useState("#fff");
    const [colorName, setColorName] = useState("#fff");
    const [copyColor, setCopyColor] = useState("#fff");

    useEffect(()=>{
        
        setInterval(() => {
            function colorChangerFn() {
                let color = "#"
                let colorsData = "0123456789abcdef"
                
                for (let i = 1; i <= 6; i++) {
                    const randomNum =  Math.floor(Math.random() * colorsData.length); 
                    color += colorsData.charAt(randomNum);       
                }  
                return color;
            }
            const new_color = colorChangerFn()

            // setColor(new_color)
            // setColor(colorChangerFn)
            // setColorName(()=>new_color)
        
            setColorName(()=>colorChangerFn())
            setColor(()=>colorChangerFn())
            setCopyColor("#fff")
        }, 1000);

    },[])

    return ( 
        <>
            <div style={{backgroundColor:color}}  id='container'>
                <h2>
                    {colorName}
                </h2>
                <button style={{backgroundColor: copyColor}} onClick={()=>{
                    window.navigator.clipboard.writeText(colorName)
                    setCopyColor("#918e8e")
                }} id='btn'>copy</button>
            </div>
        </>
        );
    }

export default ColorChanger;
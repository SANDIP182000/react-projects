import { useState } from "react";
import "../styles/addtodo.style.css"


function AddTodo() {
    const [inputTodo, setInputTodo] = useState("")
    return ( 
        <>
            <div id='outer'>
                <input
                    id='input-todo'
                    onChange={(e)=>setInputTodo(e.target.value)}
                    value={inputTodo}
                    type="text"
                    placeholder='create todos'
                />
                <button id='input-btn' onClick={()=>{
                    
                    setInputTodo("")
                }} >
                    Add
                </button>
            </div>
        </>
     );
}

export default AddTodo;
import { useState } from 'react';
import "../compStyle/todoPageStyle.css"
import { useTodo } from '../context/todoContext.js';


function TodoPage() {
    const { addTodo } = useTodo()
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
                    addTodo(inputTodo)
                    setInputTodo("")
                }} >
                    Add
                </button>
            </div>
        </>
     );
}

export default TodoPage;
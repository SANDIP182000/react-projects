import { useState } from "react";
import "../styles/todolist.style.css"

function TodoList({id, todo}) {
    const [ inputTextDeco, setInputTextDeco ] = useState("solid")

    
    return ( 
        <>
            <div id='main-div'>
                <input type="checkbox" id="toggleCheck" 
                onChange={()=>{
                    
                    
                    // console.log(inputTextDeco);
                    
                    // console.log(todos);
                    // console.log(todos.filter(todo => todo.id !== id));
                   
                }
                }
                 />

                <input 
                style={{ textDecoration: inputTextDeco }}
                    id='item-input'
                    type="text"
                    value={todo}
                    placeholder='todo'
                    readOnly />

                <div id='sub-div'>
                <button onClick={()=>{
                    //todo
                }}
                    id='edit'
                    className='btns'
                    >edit</button>

                <button onClick={()=>{
                    //todo
                }}
                    id='delete'
                    className='btns'
                    >❌</button>

                </div>
            </div>
        </>
     );
}

export default TodoList;
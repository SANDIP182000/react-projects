import { useState } from 'react';
import "../compStyle/todoItemStyle.css"
import { useTodo } from '../context/todoContext.js';



function TodoItems({id, todo}) {
    const [ inputTextDeco, setInputTextDeco ] = useState("solid")
    const { todos, editTodo, deleteTodo, toggleComplete } = useTodo()

    
    return ( 
        <>
            <div id='main-div'>
                <input type="checkbox" id="toggleCheck" 
                onChange={()=>{
                    setInputTextDeco(()=>
                        todos.filter(todo => todo.id === id)
                            .map(todo => (todo.complete === false)? "solid" : "line-through")
                    )
                    // console.log(inputTextDeco);
                    
                    // console.log(todos);
                    // console.log(todos.filter(todo => todo.id !== id));
                    toggleComplete(id)
                }
                }
                 />

                <input 
                style={{ textDecoration: inputTextDeco }}
                 id='item-input' type="text" value={todo} placeholder='todo' readOnly />

                <div id='sub-div'>
                <button onClick={()=> editTodo(id, todo) } id='edit' className='btns'>edit</button>

                <button onClick={()=> deleteTodo(id) } id='delete' className='btns'>❌</button>
                </div>
            </div>
        </>
     );
}

export default TodoItems;
import { useDispatch, useSelector } from "react-redux"
import { addTodo, updateTodo, removeTodo } from "../features/todo/todoslice.tsx";

function Todos() {

    

    return ( 
        <>
            <div>
                {

                }
            <input type="text" />
            <button>update</button>
            <button>delete</button>
            </div>
        </>
     );
}

export default Todos;
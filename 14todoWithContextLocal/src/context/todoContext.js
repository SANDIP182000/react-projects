import { createContext, useContext } from 'react';

const todoContext = createContext({
    todos: [
        {
            lon: 1,
            lat: 1
        }
    ],
    addTodo: (todo)=>{},
    editTodo: (id, todo)=>{},
    deleteTodo: (id)=>{},
    toggleComplete: (id)=>{}
})


const useCallLocation = ()=>{
    return useContext(todoContext)
}


export { todoContext, useTodo }
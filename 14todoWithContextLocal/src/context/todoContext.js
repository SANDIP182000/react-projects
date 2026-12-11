import { createContext, useContext } from 'react';

const todoContext = createContext({
    todos: [
        {
            id: 1,
            todoMsg: "new to do",
            complete: false
        }
    ],
    addTodo: (todo)=>{},
    editTodo: (id, todo)=>{},
    deleteTodo: (id)=>{},
    toggleComplete: (id)=>{}
})


const useTodo = ()=>{
    return useContext(todoContext)
}


export { todoContext, useTodo }
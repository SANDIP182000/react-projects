import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [{id: 1, text: "hello world"}];

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers:{
        addTodo: (state, action) =>{
            console.log("state", state);
            console.log("action", action);
            
            const todo = {
                id: nanoid(),
                text: action.payload.text
            }

        
        },
        
        updateTodo: (state, action) =>{

        },

        removeTodo: (state, action) =>{

        }
    }
})

export const {addTodo, removeTodo} = todoSlice.actions

export default todoSlice.reducer
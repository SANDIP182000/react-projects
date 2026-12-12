import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
    todos: [{id: "1", text: "Hello world"}]
}

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action)=>{
            type todoType = {
                id: string,
                text: string
            }
            const todo: todoType = {
                id: nanoid(),
                text: action.payload
            }

            state.todos.push(todo);
        },
        updateTodo: (state, action)=>{
            state.todos.map((item)=>{
                if (item.id == action.payload.id) {
                    item.text = action.payload.text;
                };
            })
        },
        removeTodo: (state, action)=>{
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
        }
    }
});

export const {addTodo, updateTodo, removeTodo} = todoSlice.actions;

export default todoSlice.reducer;
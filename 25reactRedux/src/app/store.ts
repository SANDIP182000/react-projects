import { configureStore } from "@reduxjs/toolkit"
import todoSlice from "../features/todo/todoslice.ts";


const store = configureStore({
    reducer : {
        todoStore: todoSlice
    }
})

export default store;
import { configureStore } from "@reduxjs/toolkit"
import todoSlice from "../features/todos/todoSlices.js"

const store = configureStore({
    todoStore: todoSlice
})

export default store;
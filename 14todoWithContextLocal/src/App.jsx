import { TodoPage, TodoItems } from './components'
import './App.css'
import { todoContext } from './context/todoContext.js'
import { useState } from 'react';

function App() {

  let [ todos, setTodos ] = useState([])

  const addTodo = (todo) => {
    if (todo.trim() === "") {
      return;
    }
    setTodos(() => [...todos, {id: Date.now(), todoMsg: todo, complete: true}])
    // console.log(todos);
  };

  const editTodo = (id, todo) => {

  };

  const deleteTodo = (id) => {
    setTodos(() => todos.filter(todo => todo.id !== id))
    console.log(todos);
    
  };

  const toggleComplete = (id) => {
    setTodos(()=> todos.map(todo => todo.id === id ? { ...todo, complete: !todo.complete } : todo));   
  };


  return (
    <>
      <todoContext.Provider value={{ todos, addTodo, editTodo, deleteTodo, toggleComplete }}>
        <div id='outer-div'>
          <TodoPage/>
          {
            todos.map((ele)=>{
              return(
                <TodoItems id={ele.id} todo={ele.todoMsg} key={ele.id}/>
              )
            })
          }
        </div>
      </todoContext.Provider>
    </>
  )
}

export default App

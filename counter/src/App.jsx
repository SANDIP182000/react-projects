import { useState } from 'react'

// function App() {
//   let [counter, setCounter] = useState(5)

//   console.log(typeof setCounter);
//   console.log(setCounter);

//   const addValue = ()=>{
//     if (counter < 20) {
//       setCounter(++counter)
      
//     }
//   }

//   const removeValue = ()=>{
//     if (counter > 0) {
//       setCounter(--counter)
//     }
//   }
  
//   return(
//     <>
//       <h1>Chai aur react</h1>
//       <h2>Counter value: {counter}</h2>

//       <button
//       onClick={addValue}
//       >Add value {counter}</button> 
//       <br />
//       <button
//       onClick={removeValue}
//       >remove value {counter}</button>
//       <p>footer: {counter}</p>
//     </>
//   )
// }

function App() {
  const [counter, setCounter] = useState(5);

  const updateOne = function () {
    setCounter(counter => counter + 1);
  }

  const updateAnotherOne = function () {
    setCounter(counter => counter + 1);
    setCounter(counter => counter + 1);
  }

  return (
    <>
      <button onClick={updateOne}>{counter}</button>
      <h3>current value {counter}</h3>
      <button onClick={updateAnotherOne}>{counter}</button>
      <h3>current value {counter}</h3>
    </>
  )
}

export default App

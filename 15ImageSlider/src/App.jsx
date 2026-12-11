import { useState } from 'react'
import ImageSlider from './components/ImageSlider.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id='main-div'>
          <ImageSlider/>
      </div>
    </>
  )
}

export default App

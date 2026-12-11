import { useState } from 'react'
import ColorChanger from './components/colorChanger.jsx'

function App() {

  return (
    <div style={{display:"grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gridTemplateRows:"1fr 1fr", rowGap: "10px"}}>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
      <ColorChanger/>
    </div>
  )
}

export default App

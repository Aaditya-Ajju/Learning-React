import React, { useState } from 'react'
import Clock from './Clock'

function App() {
  const [color, setColor]=useState("Green")
  return (
    <div>
      <select value={color} onChange={(e)=>setColor(e.target.value)}>
        <option value="Green">Green</option>
        <option value="Blue">Blue</option>
        <option value="Red">Red</option>
        <option value="Yellow">Yellow</option>
      </select>
      <Clock color={color} />
    </div>
  )
}

export default App

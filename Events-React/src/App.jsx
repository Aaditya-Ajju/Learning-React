import React from 'react'
import { useState } from 'react'

function App() {
  const [name, setName]= useState("")
  return (
    <div>
     <h1 style={{ color: 'blue' , textTransform: 'uppercase'}}>Events In react</h1>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter your name'/>
      <h2 style={{color:'orange'}}>Hello {name}</h2>
      <button onClick={() => setName("")}>Clear</button>
    </div>
  )
}

export default App

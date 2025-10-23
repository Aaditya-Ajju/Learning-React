import React, { useState } from 'react'
import User from './User'

function App() {
  const [count,setCount]=useState(0)
  return (

    <div>
      <h1>Learning React</h1>
      <h1>Counter:{count}</h1>
      <button onClick={()=> setCount(count+1)}>Update Counter</button>
      <User />
    </div>
  )
}


export default App

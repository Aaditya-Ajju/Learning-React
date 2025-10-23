import React, { useState } from 'react'
import './Counter.css'

function Counter() {
    const [count , setCount]= useState(0);
  return (
    <div className='count'>
        <h2>Click this button to count</h2>
        <button onClick={() => setCount(count + 1)}>Count</button>
        <h2>Total:{count}</h2>
      
    </div>
  )
}

export default Counter

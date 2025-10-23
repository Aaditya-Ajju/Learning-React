import React from 'react'
import Counter from './Counter'
import CustomHook from './CustomHook'
import './App.css'

function App() {
  const { count, increment, decrement } = CustomHook();
  return (
    <div className='App'>
      {/* <h1>Welcome To My Counter App</h1> */}
      {/* <Counter /> */}
      <h1>Welcome To My Custom Hook App</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default App

import React from 'react'
import User from './User'

function App() {

  let userObj1 = {
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com"
  }
  let userObj2 ={
    name: "Jane Smith",
    age: 25,
    email: "jane.smith@example.com"
  }
  return (
    <div>
      <h1>Props Basic</h1>
      <User user={userObj1}/>
      <User user={userObj2}/>
    </div>
  )
}

export default App

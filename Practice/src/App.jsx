import React from 'react'
import User from './User'

function App() {
  const userData ={
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com"
  }
  return (
    <div>
     <User user={userData} />
    </div>
  )
}

export default App

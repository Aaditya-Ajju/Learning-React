import React from 'react'
import { useState } from 'react'

function App() {
  const [users,setUsers]= useState([])
  const [user,setUser] = useState("")
  const handleUsers = () => {
    setUsers([...users,user])
    console.log(users)
  }
  const total = users.length
  const lastUser = users[users.length - 1]
  const uniqueUsers = [...new Set(users)].length 
  return (
   
   
    <div>
      <h2>Total Users :{total}</h2>
      <h2>Last User : {lastUser}</h2>
      <h3>Unique Users : {uniqueUsers}</h3>

      <h1>Hello World</h1>
      <input type="text" onChange={(e) => setUser(e.target.value)} placeholder='enter name'/>
      <button onClick={handleUsers}>Add user</button>
      {
        users.map((user,index) => <h1 key={index}>{user}</h1>)
      }
    </div>
  )
}

export default App

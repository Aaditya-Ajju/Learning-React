import React from 'react'
import { useState } from 'react'

function App() {
  const [name, SetName] = useState("");
  const [password, SetPassword] = useState("");
  const [email, SetEmail] = useState("");
  return (
    <div>
      <h1>Controlled Component In React</h1>
      <form action="">
        <hr />
        <input type="text" onChange={(e) => SetName(e.target.value)} placeholder='Enter Your Name' />
        <hr /><br />
        <input type="password" onChange={(e) => SetPassword(e.target.value)} placeholder='Enter Your Password' />
        <hr /><br />
        <input type="text" onChange={(e) => SetEmail(e.target.value)} placeholder='Enter Your Email' />
        <hr /><br />
        <button type='submit' onClick={(e) => {
          e.preventDefault(); 
          alert(`Name: ${name}\nPassword: ${password}\nEmail: ${email}`);
        }}>
          Submit
        </button>
        <button onClick={() => { SetName(""); SetPassword(""); SetEmail(""); }}>Clear</button>
      </form>
      <h2>Your Name is : {name}</h2>
      <h2>Your Password is : {password}</h2>
      <h2>Your Email is : {email}</h2>
    </div>
  )
}

export default App

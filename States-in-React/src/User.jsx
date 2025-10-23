import React, { useState } from 'react'

function User() {
    const [name,setName]=useState("Ajju")
  return (
    <div>
        <h1>Hello,{name}</h1>
        <button onClick={()=> setName("Aadi")}>Update Name</button>
      
    </div>
  )
}

export default User

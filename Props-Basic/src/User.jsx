import React from 'react'

function User({user}) {
  return (
    <div>
        <hr />
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      
    </div>
  )
}

export default User

import React from 'react'

function User() {
    const User =[
        {id:1,name:"Aman",age:22},
        {id:2,name:"Ankit",age:23},
        {id:3,name:"Sumit",age:24},
        {id:4,name:"Rohit",age:25},
        {id:5,name:"Sourav",age:26}
    ]
  return (
    <div>
      <ul>
        {User.map((User)=>{
            return <li key={User.id}>{`My name is ${User.name} and my age is ${User.age}`}</li>
        })}
      </ul>
    </div>
  )
}

export default User

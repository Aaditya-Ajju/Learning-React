import React from 'react'
import College from './College'


function App() {
  const college = [
    {
      name :"KLU ",
      city:"Virudhunagar",
      website:"www.klu.com",
      student:[
        {
          name:"Arun",
          age:21,
          email:"arun@example.com"
        },
        {
          name:"Bala",
          age:22,
          email:"bala@example.com"
        },
        {
          name:"Charan",
          age:23,
          email:"charan@example.com"
        }
      ]
    },
    {
      name :"MIT ",
      city:"Chennai",
      website:"www.mit.com",
      student:[
        {
          name:"Dinesh",
          age:21,
          email:"dinesh@example.com"
        },
        {
          name:"Ezhil",
          age:22,
          email:"ezhil@example.com"
        },
        {
          name:"Fazil",
          age:23,
          email:"fazil@example.com"
        }
      ]
    },
    {
      name :"Anna University ",
      city:"Chennai",
      website:"www.annauniv.com",
      student:[
        {
          name:"Gokul",
          age:21,
          email:"gokul@example.com"
        },
        {
          name:"Hari",
          age:22,
          email:"hari@example.com"
        },
        {
          name:"Ishaan",
          age:23,
          email:"ishaan@example.com"
        }
      ]
    },
  ]
  return (
    <div>
      {
        college.map((college , index) =>(
          <div key={index}>
           <College college={college} />
          
          </div>
  )) 
      }

    </div>
  )
}

export default App

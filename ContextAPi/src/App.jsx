import React from 'react'
import College from './College'
import { subjectContext } from './ContextData'
import { useState } from 'react'

function App() {
  const [subject,setSubject]=useState("")
  return (
    <div style={{backgroundColor:'yellow',padding:'20px'}}>
     
    <subjectContext.Provider value={subject}>
      <select value={subject} onChange={(e)=>setSubject(e.target.value)} style={{marginBottom:"20px"}}>
        <option value="">Select Subject</option>
        <option value="Math">Math</option>
        <option value="Science">Science</option>
        <option value="English">English</option>
        <option value="History">History</option>
      </select>
     <h1>App Component</h1>
     <button onClick={()=>setSubject("")}>Clear Subject</button>
     <College />
     </subjectContext.Provider>     
    </div>
  )
}

export default App

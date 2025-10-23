import React from 'react'
import { useContext } from 'react'
import { subjectContext } from './ContextData'

function Subject() {
    const subject=useContext(subjectContext)
  return (
    <div style={{backgroundColor:"pink" , padding:"20px"}}>
      <h1>Subject is : {subject}</h1>
    </div>
  )
}

export default Subject

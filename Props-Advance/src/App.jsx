import React from 'react'
import User from './User'
import Wrapper from './Wrapper'

function App() {
  return (
    <div>
      <h1>Advance Props</h1>
      {/* <User name="John Doe"  /> */}
      {/* <User/> */}
      <Wrapper color="orange">
        <h1>Hello , EveryOne</h1>
      </Wrapper>
      <Wrapper>
        <h1>Helo , Admin</h1>
        <h2 style={{ color: 'red' }}>Please login</h2>
      </Wrapper>
    </div>
  )
}


export default App

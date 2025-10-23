import React from 'react'

function Wrapper({ children, color="red" }) {
  return (
    <div style={{ color: color, border: '10px solid green',  width: '300px', margin: '10px' }}>
     {children}
     
    </div>
  )
}

export default Wrapper

import React, { useState } from 'react'

function App() {

const [cardStyle, setcardStyle] = useState({
   border: "1px solid #cccccc3b",
 width: "200px",
 boxShadow: "1px  2px 0px  #cccccc57",
 margin: "10px"
})

const [textColor,settextColor]= useState('green')
const updateTheme = (bgColor,textColor) =>{
  setcardStyle({...cardStyle,backgroundColor:bgColor})
  settextColortextColor(textColor)
}
 
  return (
    <>

    <h1 style={{color:'red'}}>Dynamic and Conditional Styling</h1>
    <button onClick={()=>updateTheme('gray','red')}>Gray Theme</button>
    <button onClick={()=>updateTheme('white','black')}>Default Theme</button>
    <div style={{display:'flex', flexWrap:'wrap'}}>
      <div style={cardStyle}>
        <img style={{width:'200px'}} src="https://imgs.search.brave.com/UszzEkcE-A0fs0U5dgAoFXYDCJf-BDGvhSV7cfWLoNs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/ZnJvbnQuZnJlZXBp/ay5jb20vaG9tZS9h/bm9uLXJ2bXAvY3Jl/YXRpdmUtc3VpdGUv/YXVkaW8tY3JlYXRp/b24vdmlzdWFscy1z/b25ncy53ZWJw" alt=""  />
        <div style={{padding:'5px' , margin:'10px' , color:textColor }}>
          <h4>
            Ajju
          </h4>
          <p>Engineer</p>
        </div>
      </div>

    </div>


    </>


  )
}

export default App

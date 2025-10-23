import React from 'react'
import { useState } from 'react'

function Skill() {
    const [skill , setSkill] = useState([])
    const handleSkill = (e) =>{
        const value = e.target.value
        const checked = e.target.checked
        if(checked){
            setSkill([...skill , value])
        }else{
            setSkill(skill.filter((e) => e !== value))
        }
    }
  return (
    <div>
      <h1>Select Your Skill</h1>
      <input onChange={handleSkill} type="checkbox" id="php" value="PHP" />
      <label htmlFor="php">PHP</label>
        <br />
        <input onChange={handleSkill} type="checkbox" id="js" value="JavaScript" />
        <label htmlFor="js">JavaScript</label>
        <br />
        <input onChange={handleSkill} type="checkbox" id="html" value="HTML" />
        <label htmlFor="html">HTML</label>
        <br />
        <input onChange={handleSkill} type="checkbox" id="css" value="CSS" />
        <label htmlFor="css">CSS</label>
        <br />
        <h1>{skill.toString()}</h1>
    </div>
  )
}

export default Skill

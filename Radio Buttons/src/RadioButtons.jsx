import React from 'react'
import { useState } from 'react'


function RadioButtons() {
    const [gender, setGender] = useState('other')
    const [city, setCity] = useState('Delhi')

  return (
    <div>
      <h1>Select Your Gender</h1>
      <input onChange={(e) => setGender(e.target.value)} type="radio" id="male" name="gender" value="male" checked={gender === 'male'} />
      <label htmlFor="male">Male</label>
      <br />
      <input onChange={(e) => setGender(e.target.value)} type="radio" id="female" name="gender" value="female" checked={gender === 'female'} />
      <label htmlFor="female">Female</label>
      <br />
      <input onChange={(e) => setGender(e.target.value)} type="radio" id="other" name="gender" value="other" checked={gender === 'other'} />
      <label htmlFor="other">Other</label>
        <h2>Your Gender is: {gender}</h2>
        <br /><br />

        <h1>Select Your City</h1>
        <select defaultValue={"Delhi"} onChange={(e) => setCity(e.target.value)}>
          <option value="Noida">Noida</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Bangalore">Bangalore</option>
        </select>
        <h2>Your City is: {city}</h2>

    </div>
  )
}

export default RadioButtons

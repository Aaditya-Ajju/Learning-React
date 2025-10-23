import React from 'react'
import './college.css'

function College({ college }) {
    return (
        <div> {/* single parent div */}
            <h1>Name: {college.name}</h1>
            <h3>City: {college.city}</h3>
            <h3>Website: {college.website}</h3>

            {college.student.map((stud, index) => (
                <div key={index}>
                    <h2>Student Name: {stud.name}</h2>
                    <h3>Age: {stud.age}</h3>
                    <h3>Email: {stud.email}</h3>
                </div>
            ))}
        </div>
    )
}

export default College

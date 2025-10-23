import React, { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(0)

  useEffect(() => {

    console.log("update phase only");
  }, [data])
  // const handleClick = () => {
  // console.log("clicked");
  // }
  useEffect(() => {

    console.log("mounting phase");
  }, [])


  return (
    <div>
      <button onClick={() => setCount(count + 1)}>count{count}</button>
      <button onClick={() => setData(data + 1)}>data{data}</button>
    </div>
  )
}

export default App

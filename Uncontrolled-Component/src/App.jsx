import React, { useRef } from 'react'

function App() {

  const userref = useRef();
  const passwordref = useRef();

  const handleForm = (event)=>{
    event.preventDefault()
    const user = document.querySelector("#user").value;
    const password = document.querySelector("#password").value;
    console.log(user,password);
    
  }
  const handleFormRef =(event)=>{
    event.preventDefault();
    const user = userref.current.value;
    const password = passwordref.current.value;
    console.log(user , password);
    

  }



  return (
    <div>
      <h1>Uncontrolled component</h1>
      <form action="" method="post"  onSubmit={handleForm}>
      <input type="text" id='user' placeholder='enter your name' />
      <br /> <br />
      <input type="password" id='password' placeholder='Enter your password' />
      <button>Submit</button>
      </form>
      <hr />
         <h1>Uncontrolled component using Ref</h1>
 <form action="" method="post"  onSubmit={handleFormRef}>
 <input type="text " ref={userref} id='userref' placeholder='enter your name' />
 <br /> <br />
 <input type="password" ref={passwordref} id='passwordref' placeholder='Enter your password' />
 <button>Submit With Ref</button>
 </form>
    </div>
  )
}

export default App

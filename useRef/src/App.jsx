import React from "react";
import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  const inputHandler = () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color = "red";
  };
  const toggleHandler = ()=>{
    if(inputRef.current.style.display  != 'none'){
       inputRef.current.style.display = 'none';

    }else{
       inputRef.current.style.display = 'inline';

    }
  }

  return (
    <div>
      <h1>UseRef</h1>
      <input ref={inputRef} type="text" placeholder="Enter yout name" />
      <button onClick={inputHandler}>Focus on input feild</button>
      <button onClick={toggleHandler}>Toggle</button>
    </div>
  );
}

export default App;

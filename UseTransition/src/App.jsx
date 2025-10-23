// import React from 'react'
// import { useState } from 'react'

// function App() {
//   const [pending , setPending] = useState(false);
//   const handleButton = async () => {
//     setPending(true);
//     console.log("Button Clicked");
//     await new Promise((resolve) => setTimeout(resolve, 3000));
//     console.log("button hide")
//     setPending(false);
   
   
   
//   };
//   return (
//     <div>
//       <h1>Use Transition Hook in React</h1>
//       <button disabled={pending} onClick={handleButton}>Click</button>
//     </div>
//   )
// }

// export default App

import React from 'react'
import { useTransition } from 'react'

function App() {
  const [isPending , startTransition] = useTransition();
  const handleButton = () => {

    startTransition(async () => {
      await new Promise(res => setTimeout(res, 3000));
    });
  }
  return (
    <div>
      <h1>Using UseTransition in React</h1>
      <button disabled={isPending} onClick={handleButton}>Click</button>
    </div>
  )
}

export default App

import React from "react";
import { useFormStatus } from "react-dom";

function App() {
  const handleForm = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    console.log("submit");
  };
  function CustomerForm() {
    const { pending } = useFormStatus();

    return (
      <div>
        <input type="text" placeholder="Enter Name" />
        <br />
        <br />
        <input type="text" placeholder="Enter Password" />
        <br />
        <br />
        <button disabled={pending} >{pending ? "Submitting..." : "Submit"}</button>
      </div>
    );
  }
  return (
    <div>
      <h1>useFormStatus Hook in React</h1>
      <form action={handleForm}>
        <CustomerForm />
      </form>
    </div>
  );
}

export default App;

function App(){
  const name = "Ajju"
  const obj = {
    name : "Aadi",
    age : 22,
    city : "Bangalore"
  }
  const arr =["Apple","Banana","Grapes","Mango"]

  function operation(a,b,op){
    if(op === "add"){
      return a+b;
    }else if(op === "sub"){
      return a-b;
    }else{
      return a*b;
    }
  }
  
  return(
    <>

   <button onClick={()=> {alert(operation(5,3,"add"))}}>Addition</button>
   <br />
   <button onClick={()=> {alert(operation(5,3,"sub"))}}>Subtraction</button>
   <br />
   <button onClick={()=> {alert(operation(5,3,"mul"))}}>Multiplication</button>
    <br />
    <button onClick={()=>{alert(`Welcome ${name}`)}}>Click Me</button>
    <button onClick={()=>{alert(`Name: ${obj.name}`)}}>Click for Name</button>
    <button onClick={()=>{alert(`Age: ${obj.age}`)}}>Click for Age</button>
    <button onClick={()=>{alert(`City: ${obj.city}`)}}>Click for City</button>
    <br />
    <h1>{arr[0]}</h1>
    </>
  )
}
export default App;

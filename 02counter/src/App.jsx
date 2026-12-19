import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10)

  const addvalue = ()=>{
    setCounter(counter+1)
  }

  const removeValue = ()=>{
    setCounter(counter-1)
  }
  return (
    <>
      <h1>Counter: {counter} </h1>
      <button onClick={addvalue}>Add</button>
      <button onClick={removeValue}>Remove</button>
    </>
  )
}

export default App


  // let [counter, setCounter] = useState(10)
  
  // // let counter = 5

  // const addValue = ()=>{
  //   // counter = counter + 1
  //   if(counter<20){
  //     setCounter(counter + 1)
  //   }
  //   console.log("value added", counter)
  // }
  
  // const removeValue = ()=>{
  //   if(counter > 0){
  //     setCounter(counter - 1)
  //   }
  // }


  // <h1>chai and code</h1>
  //     <h2>Counter value: {counter} </h2>

  //     <button
  //     onClick={addValue}
  //     >Add btn</button>
  //     <br />
  //     <button
  //     onClick={removeValue}
  //     >Remove btn</button>

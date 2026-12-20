import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const startValue = () => {
    setIsRunning(true)
  } 
  const stopValue = () => {
    setIsRunning(false)
  }
  const resetValue = () => {
    setIsRunning(false)
    setCount(0)
  }

  useEffect(()=>{

    if(isRunning){
      const interval = setInterval(() => {
        setCount(prevCounter => prevCounter + 1)
      }, 1000);

      return () => clearInterval(interval)
    }

  },[isRunning])
  
  return (
    <>
      <h1>Counter:{count}</h1>
      <button onClick={startValue}>Start</button>
      <button onClick={stopValue}>Stop</button>
      <button onClick={resetValue}>Reset</button>

    </>
  )
}

export default App


// import { useState, useEffect } from 'react'


// function App() {
//   const [count, setCount] = useState(0)
//   useEffect(()=>{
//     const interval=setInterval(() => {
//       setCount(prevCount => prevCount + 1)
//     }, 1000);
    
//     return ()=> clearInterval(interval)
//   },[])

//   return (
//     <>
//       <h1>Counter: {count}</h1>
//     </>
//   )
// }

// export default App

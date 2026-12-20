import { useState, useCallback } from 'react'


function App() {
  const [count, setCount] = useState(0)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*{}+=~"
    ssrDynamicImportKey
    for(let i=1; i<=array.length; i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass = str.charAt(char)
    }

    setPassword(pass)

  },[length, numberAllowed, charAllowed, setPassword])

  return (
    
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
     <h1 className='text-white text-center'>Password generator</h1> I
<div className="flex shadow rounded-lg overflow-hidden mb-4">
    <input
        type="text"
        value={password}
        className="outline-none w-full py-1 px-3 bg-white"
        placeholder="Password"
        readOnly
        />
        <button className='bg-blue-700 text-white px-3 py-0.5'>copy</button>


    </div>
    </div>
  )
}

export default App

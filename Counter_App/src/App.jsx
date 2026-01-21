import React from 'react'
import { useState } from 'react'
const App=()=> {
  const [count, setCount]=useState(0)
  return (
 <>
 <div className=" h-screen flex justify-center items-center bg-gradient-to-r from-blue-300 via-green-300 to-blue-300">
  <div className="bg-white  shadow rounded py-5 px-10">
    <h3 className=" underline text-center text-xl ">Counter App Using React.Js</h3>
    <h4 className="text-center my-10 text-xl py-3 bg-blue-500 text-white ">{count}</h4>
     <div className="flex flex-col" >
      <div className="flex justify-center gap-x-4 ">
        <button
        onClick={()=>setCount(count + 1)}
         className="border px-2 py-1 rounded bg-green-500 text-white hover:bg-blue-500 shadow-xl ">Add</button>
     <button 
     onClick={()=>setCount(count - 1)}
     className="border px-2 py-1 rounded bg-green-500 text-white hover:bg-blue-500 shadow-xl ">Subtract</button>
      </div>
      
     <button 
     onClick={()=>setCount(0)}
     className="border px-2 py-1 rounded bg-green-500 text-white hover:bg-blue-500 shadow-xl  mt-8">Reset</button>
     </div>
    
  </div>

 </div>
 </>
  )
}

export default App
import React, { useMemo, useState } from 'react'

const App = () => {

  const[cnt,setCnt]=useState(0);
  const[input,setInput]=useState("");

  console.log("Re rendered...")

  const expensivetask=(n)=>{
    for(let i=0;i<=1000000000;i++){}
    return n*2;
  }

  let doubleval=useMemo(()=>{
    expensivetask(input);
  },[input]) 

  return (
    <div>
      <div>Count : {cnt}</div>
      <button onClick={()=>setCnt(c=>c+1)}>Increment</button>

      <div>
        <input value={input} onChange={(e)=>setInput(e.target.value)} type="number" 
        placeholder='Enter a Number' />
        <div>Value : {doubleval}</div>
      </div>
    </div>
  )
}

export default App

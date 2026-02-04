import { NotebookPen } from 'lucide-react'
import { Settings } from 'lucide-react'
import { RefreshCw } from 'lucide-react'
import { Dices } from 'lucide-react'
import { useEffect } from 'react'
import { useCallback } from 'react'
import { useState } from 'react'

function App() {
    const[length,setLength]=useState(8);
    const[randomString,setRandomString]=useState("");
    console.log(randomString,"hi gaurav");
    const generateRandomString= useCallback(()=>{
      if(!length){
        return alert("Plese Enter a Length");
      }
      const characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      let result="";
      for(let i=0;i<length;i++){
        const rendomIndex=Math.floor(Math.random() * characters.length);
        result=result+characters[rendomIndex];
      }
      setRandomString(result);
    },[length]);
    const copyToClipboard = useCallback(() => {
  if (!randomString) {
    alert("Pehle text generate karo ");
    return;
  }

  navigator.clipboard.writeText(randomString)
    .then(() => {
      alert("Text copied successfully ");
    })
    .catch(() => {
      alert("Copy failed ❌");
    });
}, [randomString]);
    // useEffect(()=>{
    //   generateRandomString();
    // },[generateRandomString]);
  return (
    <div className='h-screen w-screen bg-[url(/bg-image.png)] bg-center bg-cover flex items-start md:items-center md:justify-center '>
      <div className='w-90 h-170 ml-3 mt-3  rounded-2xl md:w-140 md:h-130 shadow-xl/20 '>
        <div className='w-85 h-24 border-b-2 border-purple-600 rounded-tl-2xl rounded-tr-2xl bg-[url(/bg-image.png)] bg-cover  md:h-25 md:w-140 flex items-center justify-center gap-2 md:gap-4'>
          <div className='h-15 w-15  md:h-20 md:w-20  flex items-center justify-center'>
            <NotebookPen className='text-white size-13 md:size-20'/>
          </div>
          <h1 className='text-2xl text-white font-bold md:text-3xl'>Random Text Generator</h1>
        </div>
        <div className='w-80 h-138 mt-2 ml-4 md:w-130 rounded-3xl md:ml-4 md:mt-2 md:h-98 bg-white/60 shadow-xl/20'>
       <div> <label className='ml-14 text-2xl md:p-4 md:ml-0'>Enter Length of Text</label></div>
          <div className='md:flex md:items-center md:justify-center md:gap-2'>
            <input type="number" value={length} min="1" onChange={(e)=>setLength(Number(e.target.value))} className='text-center font-bold border-2 outline-none shadow-xl ml-10 mt-4 w-60 md:mt-3.5 md:w-80 md:ml-1'/>
          <div><button onClick={generateRandomString} className='w-40 h-7 ml-18 md:ml-0 mt-6 md:mt-3 bg-sky-300 text-center rounded-4xl font-bold text-white cursor-pointer'>Generate Text</button></div>
          </div>
          <div className='mt-8 text-2xl ml-16 md:ml-3'><label>Generated Text :</label></div>
          <div><input type="text" value={randomString} readOnly className='w-60 h-40 rounded-2xl md:rounded-none border-2 outline-none ml-10 mt-5 md:ml-4 md:h-20 md:w-110 bg-gray-200 text-3xl md:text-2xl font-bold text-center'/></div>
        <div className='ml-20 md:ml-40 mt-10'><button onClick={copyToClipboard} className='w-40 h-10 font-bold rounded-2xl bg-purple-600 text-white cursor-pointer'>Copy Text</button></div>
        <div className='w-80 mt-3 md:w-130 md:mt-0 h-17 text-gray-400  flex items-center justify-around'>
          <div className='w-15 h-16  flex items-center justify-center'><Dices className='size-13'/></div>
          <div className='w-15 h-16  flex items-center justify-center'><Settings className='size-13'/></div>
          <div className='w-15 h-16  flex items-center justify-center'><RefreshCw className='size-13'/></div>

        </div>
        </div>
        
      </div>
    </div>
  )
}

export default App

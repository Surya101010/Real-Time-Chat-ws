import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const inputref=useRef<HTMLInputElement>(null);
  
  const wsRef=useRef();
  const [messages,setMessages]=useState(["hi there","hello"])
  useEffect(()=>{
    const ws = new WebSocket("http://localhost:8081")
    ws.onmessage=(event)=>{
      setMessages(m=>[...m,event.data])
    }
    wsRef.current=ws;
    ws.onopen =()=>{
      ws.send(JSON.stringify({
        type:"join",payload:{
          roomId:"red"
        }
      }))
    }
    return ()=>{
      ws.close()
    }
  },[])
  return (
    <div className='h-screen bg-black '>
      <br /><br></br>
      <div className='h-[85vh]'>
        {messages.map(message =><div className='m-8'><span className='bg-white text-black p-4 rounded'>{message}</span></div>)}
      </div>
        <div className='w-full bg-white flex'>
          <input className='flex-1 p-4' ref={inputref}></input>
          <button className='bg-purple-600 text-white p-4' onClick={()=>{wsRef.current.send(JSON.stringify({
            type:"chat",
            payload:{
              message : inputref.current?.value
            }
          }))}} >
            Send message
          </button>
        </div>
      </div>
  )
}

export default App

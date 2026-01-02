
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Fragment, useEffect, useRef, useState } from "react"

function App() {
  const [task, setTask] = useState("")
  const Inputref = useRef()
  const [listItems, setListitems] = useState([])
  const [id, setId] = useState(1)

  useEffect(() => {
    setListitems("")
    setId(1)
  }, [])

  const addTask = () => {
    if (task.trim() === "") return;
    setListitems((prev) => [...prev, { id: id, task: task }])
    Inputref.current.value = ""
    Inputref.current.focus()
    setTask("")
  }
  const Clear = () => {
    setListitems([])
  }

  const deleteTask = (index) =>{
    setListitems(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <>
      <div className='todo flex justify-center'>
        <div className='page h-150 w-100 flex flex-col items-center'>
          <h1 className='bg-violet-500 w-screen text-center text-2xl text-white font-lucky'> TODO APP</h1>
          <div className='w-screen mb-5 mt-5 flex justify-around' >
            <input className='w-80 border border-violet-500 rounded-md' ref={Inputref} placeholder="Enter your task" onChange={(e) => setTask(e.target.value)} />
            <div className='w-40'>
              <button onClick={addTask} className='bg-violet-500/30 p-1 rounded-md active:bg-violet-700 font-fredoka'> Add Task </button>&nbsp;
              {listItems.length>0 && <button onClick={Clear} className='bg-red-500/30 rounded-md p-1 active:bg-red-700 font-fredoka'> Clear All </button>}
            </div>


          </div>
          <div>
            {listItems.length > 0 ? <ol> {listItems.map((item, index) => (
              <div key={index} className='w-100 h-15 p-3 flex justify-between items-center border border-violet-500 rounded-md bg-violet-500/20 mb-2 font-fredoka'>
                <li style={{ textTransform: "capitalize" }}> {index+1}. {item.task}  </li>
                <button onClick={ () => deleteTask(index) } className='bg-red-500/30 p-1 active:bg-red-700 rounded-md font-flower'> Delete </button> 
              </div>
            )
            )
            } </ol> : 
              <p className='font-fredoka'> No Task Available </p>}
          </div>
        </div>
      </div>
    </>
  )
}

export default App

import { useState , useEffect } from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinised, setshowFinised] = useState(true)
  
  useEffect(() => {
    let checkLen = localStorage.getItem("Todos")
    if(checkLen){
      let Todos = JSON.parse(localStorage.getItem("Todos"))
      settodos(Todos)
    }
  }, [])
  const SavetoLS = (Todos) => {
    localStorage.setItem("Todos" , JSON.stringify(Todos))
  }
  
  const handleChange = (e) => {
    settodo(e.target.value)
  }
  const handleAdd = () => {
    const newTodos = [...todos, { id : uuidv4(), todo, isCompleted:false }]
    settodos(newTodos)
    SavetoLS(newTodos)
    settodo("")
    
  }
  const handleCheckbox = (e) => {
    let id = e.target.name
    let idx = todos.findIndex(item=>{
      return item.id===id;
    })
    let newTodos = [...todos]
    newTodos[idx].isCompleted = !newTodos[idx].isCompleted;
    settodos(newTodos)
    SavetoLS(newTodos)
  }
  const handleDelete = (e ,id) => {
  let isConfirmed = window.confirm("Are your sure you want to delete this task?")
  if (isConfirmed){
  let newTodos = todos.filter(items=>{
    return items.id!==id;
  })
  settodos(newTodos)
  SavetoLS(newTodos)}
 
  }
  const handleEdit = (e ,id) => {
    let t = todos.filter(items=>{
      return items.id === id;
    })
    settodo(t[0].todo)
    let newTodos = todos.filter(items=>{
    return items.id !== id
  })
  settodos(newTodos)
  SavetoLS(newTodos)
  }
  const toggleShowFinished = (e) => {
    setshowFinised(!showFinised)
  }
  
  
  return (
    <div className='bg-black h-full'>
      <Navbar />
      <div className="md:container md:w-3/4 min-h-screen md:mx-auto rounded-xl my-6 mb-4 bg-gray-700 text-white">
        <h1 className='text-3xl font-bold text-center py-1 underline'>MyTodoList</h1>
        <div className="AddItem flex items-center text-lg font-semibold my-2 mx-2 text-purple-200 uppercase">Add Item</div>
        <input type="text" onChange={handleChange} value={todo} className='mx-2 bg-white md:w-1/4 py-1 text-black' />
        <button onClick={handleAdd} disabled={todo.length<1} className='w-16 mx-6 h-8 disabled:bg-slate-600 bg-indigo-700 rounded-lg cursor-pointer hover:bg-indigo-900 enabled:hover:font-bold transition-all'>Save</button>
        <div className="showFinished mt-4 text-lg uppercase font-semibold text-purple-200">
          <input onChange={toggleShowFinished} type="checkbox" name="" id="" checked={showFinised} /> Show Finished
        </div>
        <div className="list text-lg font-semibold my-2 mt-4 mx-2 text-purple-200 uppercase">
          <h1>My List</h1>
        </div>
        <div className="CheckEmpty mx-2 text-[14px] font-bold underline italic">
          {todos.length===0 && <div>The list is empty!</div>}
        </div>
        {todos.map(item => {
          return (showFinised || !item.isCompleted) && <div className="todo flex md:w-1/2 mx-2 my-4 items-center justify-between bg-white py-1" key={item.id}>
            <div className='flex items-center gap-1'>
            <div className="Checkbox"><input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" className='w-10'/></div>
            <div className={`${item.isCompleted?"line-through text-black":"text-black"} max-w-3/4 wrap-anywhere`}>{item.todo}</div>
            </div>
            <div className="Buttons flex">
              <button className="edit w-10 mx-1 h-6 text-xs  bg-indigo-700 rounded-lg cursor-pointer hover:bg-indigo-900 hover:font-bold transition-all" onClick={(e)=>{handleEdit(e,item.id)}}>Edit</button>
              <button className="delete w-10 mx-1 h-6 text-xs bg-indigo-700 rounded-lg cursor-pointer hover:bg-indigo-900 hover:font-bold transition-all" onClick={(e)=>{handleDelete(e,item.id)}}>Delete</button>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}

export default App

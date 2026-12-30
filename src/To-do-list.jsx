import React,{useEffect} from 'react'


const TodoList = () => {

const Storage_key='taskArchive'

const [tasks,setTasks]=React.useState(()=>{
try{
    const saved=localStorage.getItem(Storage_key)
    return saved? JSON.parse(saved):[]
}

catch(error){
console.log(`An error occurred here is moe info:${error}`)
return []
}
})

useEffect(() => {
  try {
    localStorage.setItem(Storage_key, JSON.stringify(tasks));
  } catch (error) {
    console.log(`local storage failed ${error}`);
  }
}, [tasks]);

const [newTask,setNewTask]=React.useState('')

function handleInputChange(event){
 setNewTask(event.target.value)
}

function addTask(){
  if(newTask){
    setTasks(prevTasks=>prevTasks?[...prevTasks,newTask]:[newTask])
    setNewTask('')
  }
}

function removeTask(taskindex){
 setTasks(prevTasks=>prevTasks.filter((task,index)=>taskindex!==index))
}

function moveTaskUP(index){
    
    if(index>0){
     const updatedTasks=[...tasks];
     [updatedTasks[index-1],updatedTasks[index]]=[updatedTasks[index],updatedTasks[index-1]]
     setTasks(updatedTasks)
    }


}

function moveTaskDown(index) {
  if (index >= 0 && index < tasks.length - 1) {
    const updatedList = [...tasks];
    [updatedList[index], updatedList[index + 1]] = [
      updatedList[index + 1],
      updatedList[index],
    ];
    setTasks(updatedList);
  }
}
  return (
    <div className='todolist flex flex-col content-center items-center pt-10 mx-auto'>
         <h1 className='text-start -ml-10 text-2xl mb-2 font-extrabold text-purple-600'>To-do-list</h1>
         <div className="flex flex-row gap-2">
            <input className='border-2 outline-0 border-blue-950 w-60 text-center h-10 px-2 py-3' placeholder='Enter task here' type="text" value={newTask} onChange={handleInputChange} />
                <button onClick={addTask} className='bg-purple-800 font-bold text-white p-1 w-20 h-10 text-center '>Add</button>

         </div>
       <ol className="list-decimal list-inside mt-10 flex flex-col gap-2">
  {tasks.map((task, index) => (
    <li
      key={index}
      className="w-max min-w-65 bg-purple-700 p-2.5 font-serif font-semibold text-amber-50 marker:font-bold marker:text-amber-300"
    >
      <span className="inline-flex w-[calc(100%-1.5rem)] items-center justify-between gap-4">
        <span>{task}</span>
        <div className="buttons flex gap-2">
          <button className="delete-btn border-2 p-1" onClick={()=>removeTask(index)}>Delete</button>
          <button onClick={()=>moveTaskUP(index)} className="border-2">👆</button>
          <button className="border-2" onClick={()=>moveTaskDown(index)}>👇</button>
        </div>
      </span>
    </li>
  ))}
</ol>

        
    </div>
  )
}

export default TodoList
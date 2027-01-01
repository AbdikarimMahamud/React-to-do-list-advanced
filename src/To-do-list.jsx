import React,{useEffect} from 'react'
import {initializeApp} from 'firebase/app'
import{ref,push,remove,getDatabase, onValue} from 'firebase/database'

const userSettings={
  databaseURL:"https://mytasks-74806-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app=initializeApp(userSettings)
const database=getDatabase(app)
const rootRef=ref(database)
const myTaskDb=ref(database,'myTaskDb')

const TodoList = () => {

const Storage_key='taskArchive'

const [tasks,setTasks]=React.useState([])




useEffect(() => {
  
  try {
    onValue(myTaskDb,(snapshot)=>{
      if(!snapshot.exists()){
        return setTasks([])
      }
    else{
     const data=snapshot
     if(data){
      const ArchivedData=data.val()
      const formattedData=Object.entries(ArchivedData).map(dataItem=>{
        return({
          id:dataItem[0],
          content:dataItem[1]
        })
      })
      setTasks([...formattedData])
      
      
     }}

     
      
  })
    
  } catch (error) {
   console.log(`server-side-error${error}`)
  }

}, []);

const [newTask,setNewTask]=React.useState('')

function handleInputChange(event){
 setNewTask(event.target.value)
}

function addTask(){
  if(newTask.length){
   push(myTaskDb,newTask)
    setNewTask('')
    
  }
}

async function removeTask(taskId){
  try{
 await remove(ref(database,`myTaskDb/${taskId}`))
  }

  catch(error){
    console.log(error)
  }
}

function moveTaskUP(taskindex){
    
  const currentIndex=tasks.findIndex(task=>task.id===taskindex)

  if(currentIndex<=0){
    return
  }
const updateTasks=[...tasks];
[updateTasks[currentIndex],updateTasks[currentIndex-1]]=[updateTasks[currentIndex-1],updateTasks[currentIndex]];
setTasks(updateTasks);
  
   


}

function moveTaskDown(taskindex) {
const currentIndex=tasks.findIndex(task=>task.id===taskindex);
if(currentIndex===tasks.length-1||currentIndex===-1){
return
}
  const updateTasks=[...tasks];
  [updateTasks[currentIndex],updateTasks[currentIndex+1]]=[updateTasks[currentIndex+1],updateTasks[currentIndex]];
  setTasks(updateTasks)



}

useEffect(()=>{
  console.log(tasks)
},[tasks])
  return (
    <div className='todolist flex flex-col content-center items-center pt-10 mx-auto'>
         <h1 className='text-start -ml-10 text-2xl mb-2 font-extrabold text-purple-600'>To-do-list</h1>
         <div className="flex flex-row gap-2">
            <input className='border-2 outline-0 border-blue-950 w-60 text-center h-10 px-2 py-3' placeholder='Enter task here' type="text" value={newTask} onChange={handleInputChange} />
                <button onClick={addTask} className='bg-purple-800 font-bold text-white p-1 w-20 h-10 text-center '>Add</button>

         </div>
       <ol className="list-decimal list-inside mt-10 flex flex-col gap-2">
  {tasks.map((task) => (
    <li
      key={task.id}
      className="w-max min-w-65 bg-purple-700 p-2.5 font-serif font-semibold text-amber-50 marker:font-bold marker:text-amber-300"
    >
      <span className="inline-flex w-[calc(100%-1.5rem)] items-center justify-between gap-4">
        <span>{task.content}</span>
        <div className="buttons flex gap-2">
          <button className="delete-btn border-2 p-1" onClick={()=>removeTask(task.id)}>Delete</button>
          <button onClick={()=>moveTaskUP(task.id)} className="border-2">👆</button>
          <button className="border-2" onClick={()=>moveTaskDown(task.id)}>👇</button>
        </div>
      </span>
    </li>
  ))}
</ol>

        
    </div>
  )
}

export default TodoList
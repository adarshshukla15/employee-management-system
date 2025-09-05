import React from 'react'
import { useState } from 'react'
import { AuthContext } from '../../../../context/AuthProvider'
import { useContext } from 'react'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

   const [taskTitle, setTaskTitle] = useState('')
   const [taskDescription, setTaskDescription] = useState('')
   const [taskDate, setTaskDate] = useState('')
   const [assignTo, setAssignTo] = useState('')
   const [category, setCategory] = useState('')

   const [newTask, setNewTask] = useState({})

    const submitHandler=(e)=>{
        e.preventDefault()

        setNewTask({taskTitle, taskDescription, taskDate, assignTo, category, active:false, newTask:true, completed:false, failed:false })

        const data= userData              // userdata ke andar employee ka data h isliye liya hai 

        data.forEach(function(elem){
            if(assignTo==elem.firstName){
                elem.tasks.push(newTask)
                elem.taskCount.newTask= elem.taskCount.newTask+1
            }
        })
        setUserData(data)       // employee ke data mein newtask assign karne ke baad naye data ko set kar dia 
        console.log(data)

        setTaskTitle('')
        setTaskDescription('')
        setTaskDate('')
        setCategory('')
        setAssignTo('')
    }
  


  return (
       <div className='mt-5 mb-7 ml-10 mr-10'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}
             className='flex w-full justify-between'>
                <div className='w-[50%]'>
                   <div >
                   <h3 className='text-xl text-gray-300 mb-1 font-semibold'>Task Title</h3>
                   <input 
                   value={taskTitle}
                   onChange={(e)=>{
                    setTaskTitle(e.target.value)
                   }} className='text-xm py-1 px-2 w-4/5 rounded outline-none hover:border-emerald-300 bg-transparent border-2 border-gray-400 mb-4' type= "text" placeholder='enter the task' />
                   </div>

                   <div>
                   <h3 className='text-xl text-gray-300 mb-1 font-semibold'>Date</h3>
                   <input value={taskDate}
                   onChange={(e)=>{
                    setTaskDate(e.target.value)
                   }}className= 'text-xm py-1 px-2 w-4/5 rounded outline-none hover:border-emerald-300 bg-transparent border-2 border-gray-400 mb-4' type="date" />
                   </div>

                   <div>
                   <h3 className='text-xl text-gray-300 mb-1 font-semibold'>Assign to</h3>     
                   <input value={assignTo}
                   onChange={(e)=>{
                    setAssignTo(e.target.value)
                   }} className='text-xm py-1 px-2 w-4/5 rounded outline-none hover:border-emerald-300 bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='employee name' />  
                   </div>

                   <div >
                   <h3 className='text-xl text-gray-300 mb-1 font-semibold'>Category</h3>  
                   <input value={category} 
                   onChange={(e)=>{
                    setCategory(e.target.value)
                   }}className='text-xm py-1 px-2 w-4/5 rounded outline-none hover:border-emerald-300 bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='design, dev, etc'/>
                   </div> 
                   <div>
                   </div>
                </div>

                <div className='w-[50%] flex flex-col '>
                    <h3 className='text-xl text-gray-300 font-semibold'>Description</h3>
                    <textarea value={taskDescription} 
                    onChange={(e)=>
                        setTaskDescription(e.target.value)
                    }className='bg-transparent border-2 h-50 border-gray-300 hover:border-emerald-300 py-3 px-5 rounded text-sm mt-3 w-full' name="" id=""></textarea>
                    <button className='bg-emerald-400 py-3 outline-none hover:bg-emerald-600 text-xl font-semibold rounded mt-7 width-full'>Create Task</button>
                </div>
            </form>
            
    </div>
  )
}

export default CreateTask

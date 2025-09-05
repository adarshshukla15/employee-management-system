import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='p-3 ml-5 flex flex-row gap-5'>
      <div className='bg-blue-500 p-6 mt-5 w-1/2 flex flex-col rounded-2xl'>
        <h1 className=' mt-2 text-3xl font-semibold'>{data.taskCount.newTask}</h1>
        <h2 className='mt-2 mb-3 text-xl font-semibold'>New Task</h2>
      </div>

      <div className='bg-green-500 p-6 mt-5 w-1/2 flex flex-col rounded-2xl'>
        <h1 className=' mt-2 text-3xl font-semibold'>{data.taskCount.completed}</h1>
        <h2 className='mt-2 mb-3 text-xl font-semibold'>Completed Task</h2>
      </div>

      <div className='bg-yellow-500 p-6 mt-5 w-1/2 flex flex-col rounded-2xl'>
        <h1 className=' mt-2 text-3xl font-semibold'>{data.taskCount.active}</h1>
        <h2 className='mt-2 mb-3 text-xl font-semibold'>Active Task</h2>
      </div>

      <div className='bg-red-500 p-6 mr-5 mt-5 w-1/2 flex flex-col rounded-2xl'>
        <h1 className=' mt-2 text-3xl font-semibold'>{data.taskCount.failed}</h1>
        <h2 className='mt-2 mb-3 text-xl font-semibold'>Failed Task</h2>
      </div>
     
    </div>
  )
}

export default TaskListNumber

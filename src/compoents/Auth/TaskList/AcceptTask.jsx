import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <div>
      <div className='flex-shrink-0 h-[300px] w-[300px] bg-yellow-500 rounded-xl'>
        <div className='p-4 flex justify-between'>
            <h3 className='bg-red-500 px-4 py-2 rounded-xl font-semibold text-md'>{data.category}</h3>
            <h3 className='font-semibold px-4 py-2 text-black text-md'>{data.taskDate}</h3>
        </div>
            <h2 className='text-xl ml-7 mt-2 font-semibold text-black'>{data.taskTitle}</h2>
            <h3 className='text-md text-black font-semibold p-5'>{data.taskDescription}</h3> 
        <div className='flex justify-between mt-4 p-3 '>
            <button className='bg-green-500 py-1 px-2 text-sm '>Mark as Completed</button>
            <button className='bg-red-500 py-1 px-2 text-sm'>Mark as Failed</button>
        </div> 
       
        
      </div>

       
    </div>
  )
}

export default AcceptTask

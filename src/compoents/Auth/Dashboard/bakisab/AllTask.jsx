import React from 'react'
import { AuthContext } from '../../../../context/AuthProvider'
import { useContext } from 'react'

const AllTask = () => {

     const [userData, setUserData] = useContext(AuthContext)
  return (
    <div className='bg-gray-900 h-50 p-5 rounded mt-3 overflow-auto '>
      <div className='bg-red-400 mb-2 flex rounded justify-between py-2 px-4'>
                   <h2 className='w-1/5 font-semibold text-xm'>Employee Name</h2>
                   <h3 className='w-1/5 font-semibold text-xm'>New Task</h3>
                   <h5 className='w-1/5 font-semibold text-xm'>Active Task</h5>
                   <h5 className='w-1/5 font-semibold text-xm'>Completed</h5>
                   <h5 className='w-1/7 font-semibold text-xm'>Failed</h5>

      </div>
      <div className='h-[50%] overflow-auto'>
       {userData.map(function(elem,idx){
                  return <div key={idx} className='bg-transparent mb-2 flex rounded justify-between py-2 px-4'>
                   <h2 className='w-1/8 font-semibold text-xm'>{elem.firstName}</h2>
                   <h3 className='w-1/8 font-semibold text-xm'>{elem.taskCount.newTask}</h3>
                   <h5 className='w-1/8 font-semibold text-xm'>{elem.taskCount.active}</h5>
                   <h5 className='w-1/8 font-semibold text-xm'>{elem.taskCount.completed}</h5>
                   <h5 className='w-1/8 font-semibold text-xm'>{elem.taskCount.failed}</h5>

             </div>
            })}
     
      </div>
           
    </div>
  )
}

export default AllTask
 
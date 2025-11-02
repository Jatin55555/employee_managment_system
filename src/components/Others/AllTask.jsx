import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData,setUserData] = useContext(AuthContext)
    // console.log(authData.employees)
  return (
    <div id='AllTask' className='p-5 mt-5 rounded h-60 bg-[#1c1c1c]'>
         <div className='bg-red-400 mb-2 flex justify-between py-2 px-4 gap-3 rounded-xl'>
            <h2 className='text-lg w-1/5 bg-red-600 rounded flex items-center justify-center'>Employee Name</h2>
            <h3 className='text-lg w-1/5 rounded flex items-center justify-centerbg-red-600'>New Task </h3>
            <h5 className='text-lg w-1/5 rounded flex items-center justify-centerbg-red-600'>Active Task</h5>
            <h5 className='text-lg w-1/5 rounded flex items-center justify-center bg-red-600'>Completed</h5>
            <h5 className='text-lg w-1/5 bg-red-600 rounded flex items-center justify-center'>Failed</h5>
        </div>
        
        <div id="list" className='h-[80%] overflow-auto '>
            {userData.map(function(elem ,idx){
            return <div  key ={idx}className='bg-red-400 mb-2 flex justify-between py-2 px-4 rounded-xl'>
            <h2 className=' text-lg w-1/5  '>{elem.name}</h2>
            <h3 className='text-lg w-1/5 '>{elem.taskCounts.newTask} </h3>
            <h5 className='text-lg w-1/5 '>{elem.taskCounts.active}</h5>
            <h5 className='text-lg w-1/5 '>{elem.taskCounts.completed}</h5>
            <h5 className='text-lg w-1/5 '>{elem.taskCounts.failed}</h5>
        </div>
        })}
        </div>
    </div>
  )
}

export default AllTask
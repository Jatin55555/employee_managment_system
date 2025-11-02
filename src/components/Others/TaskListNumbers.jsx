import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
        <div className='py-6 px-10 rounded-2xl w-[45%] bg-red-400'>
         <h2 className='text-3xl font-semibold'>{data.taskCounts.newTask}</h2>
         <h3 className='text-3xl font-medium'>New Task</h3> 
         </div>
        <div className='py-6 px-10 rounded-2xl w-[45%] bg-blue-500'>
         <h2 className='text-3xl font-semibold'>{data.taskCounts.active}</h2>
         <h3 className='text-3xl font-medium'>Accepted Task</h3> 
         </div>
        <div className='py-6 px-10 rounded-2xl w-[45%]  bg-yellow-400'>
         <h2 className='text-3xl font-semibold text-black'>{data.taskCounts.failed}</h2>
         <h3 className='text-3xl font-medium text-black'>Failed</h3> 
         </div>
        <div className='py-6 px-10 rounded-2xl w-[45%] bg-green-500'>
         <h2 className='text-3xl font-semibold'>{data.taskCounts.completed}</h2>
         <h3 className='text-3xl font-medium'>Completed</h3> 
         </div>
    </div>
  ) 
}

export default TaskListNumbers
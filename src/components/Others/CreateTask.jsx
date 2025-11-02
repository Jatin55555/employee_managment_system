import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
 
  const [userData,setUserData] = useContext(AuthContext)

  const  [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [category, setCategory] = useState('')
  const [assignTo, setAssignTo] = useState('')

  const [newTask, setNewTask] = useState({})
  const submithandler = (e)=>{
      e.preventDefault()

      setNewTask({taskTitle,taskDescription,category,taskDate,active:false,newTask:true,failed:false,completed:false})

      const data = userData
      
      // const data = JSON.parse(localStorage.getItem('employees'))
      // console.log(userData.employees)

      data.forEach(function(elem){
        if(assignTo == elem.name){
          elem.tasks = elem.tasks || [];
    elem.tasksCounts = elem.tasksCounts || { newTask: 0, active: 0, failed: 0, completed: 0 };

    
          elem.tasks.push(newTask)
          elem.tasksCounts.newTask = elem.tasksCounts.newTask+1
        }
      })
      setUserData(data)
      console.log(data);
      
      // localStorage.setItem('employees',JSON.stringify(data))
      
      setTaskTitle('')
      setAssignTo('')
      setCategory('')
      setTaskDate('')
      setTaskDescription('')
  }
  return (
     <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
        <form onSubmit={(e)=>{submithandler(e)}}
          className="flex flex-wrap w-full items-start justify-between "
        >
          <div className="w-1/2">
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Task Title</h3>
              <input value={taskTitle}
              onChange={(e)=>setTaskTitle(e.target.value)}
                className="text-sm py-1 px-2 w-4/5 rouned outline-none bg-transparent b-[1px] border-gray-400  "
                type="text"
                placeholder="Make a UI design"
              />
            </div>
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5 ">Date</h3>
              <input value={taskDate}
              onChange={(e)=>setTaskDate(e.target.value)} className="text-sm py-1 px-2 w-4/5 rouned outline-none bg-transparent b-[1px] border-gray-400 " type="date" />
            </div>
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Assign To</h3>
              <input value={assignTo}
              onChange={(e)=>setAssignTo(e.target.value)} className="text-sm py-1 px-2 w-4/5 rouned outline-none bg-transparent b-[1px] border-gray-400" type="text" placeholder="Employee Name" />
            </div>
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Category</h3>
              <input value={category}
              onChange={(e)=>setCategory(e.target.value)} className="text-sm py-1 px-2 w-4/5 rouned outline-none bg-transparent b-[1px] border-gray-400" type="text" placeholder="desing,dev,etc" />
            </div>
          </div>
          <div className="w-2/5 flex flex-col items-start">
            <h3 className="text-sm text-grey-300 mb-0.5 ">Description</h3>
            <textarea value={taskDescription}
              onChange={(e)=>setTaskDescription(e.target.value)} className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent b-[1px] border-gray-400" cols="" rows="10"></textarea>
          </div>

          <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">Create Task</button>
        </form>
      </div>
  )
}

export default CreateTask
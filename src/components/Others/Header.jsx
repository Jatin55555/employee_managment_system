import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {
  
  const logOut = ()=>{
      localStorage.setItem('loggedInUser','')
      props.changeUser('')
      // window.location.reload()
  }

  // const [username, setUsername] = useState('')
  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.name)
  // }
  return (
    <div>
        <div className='flex items-end justify-between text-white'>
            <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>username.....✌</span></h1>
            <button onClick={logOut} className='bg-red-500 text-white text-lg font-medium px-4 py-2 rounded-sm'>Logout</button>
        </div>
    </div>
  )
}

export default Header
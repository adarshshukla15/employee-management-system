import React from 'react'
import { useState } from 'react'
import { setLocalStorage } from '../../../../utils/localStorage'

const Header = (props) => {

  //localStorage.clear()


  const logOut=()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    //window.location.reload()
  }

  return (
    <div className='flex items-center justify-between'>
      <div className='p-5 ml-3 flex flex-col'>
      <h2 className=' mt-5 text-2xl font-semibold'>Hello</h2>
      <h1 className='mt-2 text-4xl font-bold'>userName</h1>
      </div>
      <button onClick={logOut} className='px-5 py-3 texl-xl font-semibold cursor-pointer rounded-xl mr-5 mt-5 bg-red-600'>Log Out</button>

    </div>
  )
}

export default Header

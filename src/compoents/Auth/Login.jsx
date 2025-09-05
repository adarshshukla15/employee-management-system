import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const[email, setEmail]= useState('')
  const[password, setPassword]= useState('')

  const submitHandler=(e)=>{
    e.preventDefault()
    handleLogin(email,password)
    setEmail("")
    setPassword("")
  }

  
  return (

    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-3 border-white rounded-xl p-20 '>
            <form 
            onSubmit={submitHandler}
            
            className='flex flex-col items-center justify-center'>
                <input 
                 value={email} 
                 onChange={(e)=>{
                  setEmail(e.target.value)

                }}
                required className='text-xl text-white outline-none bg-transparent rounded-full border-2 border-white px-5 py-3' type="email" placeholder='enter your email'/>

                <input
                 value={password} 
                 onChange={(e)=>{
                  setPassword(e.target.value)
                }}
                required className='text-xl text-white outline-none bg-transparent rounded-full border-2 border-white px-5 py-3 mt-4 ' type="password" placeholder='enter your password'/>
                <button className='text-xl cursor-pointer text-white outline-none bg-emerald-600 rounded-full w-[50%] px-5 py-3 mt-7'>Log In</button>
            </form>
        </div>
      
    </div>
  )
}

export default Login

import React from 'react'
import AllTask from './bakisab/AllTask'
import CreateTask from './bakisab/CreateTask'
import Header from './bakisab/Header'

const AdminDashboard = (props) => {
  return (
    <> 
        <Header changeUser={props.changeUser}/>   
        <CreateTask/>
        <AllTask/>
     </>
  )
}

export default AdminDashboard

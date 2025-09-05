import React from 'react'
import Header from "./bakisab/Header"
import TaskListNumber from "./bakisab/TaskListNumber"
import TaskList from "../TaskList/TaskList"
import AllTask from './bakisab/AllTask'

const EmployeeDashboard = (props) => {
  return (
    <div>
        <Header changeUser={props.changeUser} data={props.data}/>
        <TaskListNumber data={props.data}/>
        <TaskList data={props.data}/>
        
    </div>
  )
}

export default EmployeeDashboard

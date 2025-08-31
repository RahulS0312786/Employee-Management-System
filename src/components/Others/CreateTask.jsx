import React, { useState } from 'react'

const CreateTask = () => {
  const[taskTitle , setTaskTitle] = useState('');
  const[taskDescription , setTaskDescription] = useState('');
  const[taskDate , setTaskDate] = useState('');
  const[assignTo , setassignTo] = useState('');
  const[category , setcategory] = useState('');

  const[newTask,setNewTask] = useState({});

  const submitHandler = (e) =>{
    e.preventDefault();
    
    const newTask = {
    taskTitle,
    taskDescription,
    taskDate,
    category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  };

      const data = JSON.parse(localStorage.getItem('employees'));
      data.forEach((elem)=>{
        if(assignTo == elem.firstName){
          elem.tasks.push(newTask);
          console.log(elem);
        }
      })

      localStorage.setItem('employees', JSON.stringify(data));

      setTaskTitle('');
      setTaskDescription('');
      setTaskDate('');  
      setassignTo('');
      setcategory('');
      
  }

  return (
    <div>
        <form onSubmit={(e)=>{
          submitHandler(e);
        }} className='ADB-form'>
            <div className='ADB-1'>  
            <div>
            <h3>Task Title</h3>
            <input 
            value={taskTitle}
            onChange={(e)=>{
              setTaskTitle(e.target.value);
            }} 
            type="text" placeholder='Make a UI Design'/>
            </div>
            <div className='ADB-2'>
            <h3>Date</h3>
            <input
            value={taskDate}
            onChange={(e)=>{
              setTaskDate(e.target.value);
            }} 
            type="date"/>
            </div>
            <div className='ADB-2'>
            <h3>Assign to</h3>
            <input
            value={assignTo}
            onChange={(e)=>{
              setassignTo(e.target.value);
            }} 
            type="text" placeholder='Employee Name'/>
            </div>
            <div className='ADB-2'>
            <h3>Category</h3>
            <input
            value={category}
            onChange={(e)=>{
              setcategory(e.target.value);
            }} 
            type="text" placeholder='Design, Software, etc'/>
            </div>
            </div>
            <div>
            <h3 className='ADB-1' id='DES'>Description</h3>
            <textarea
            value={taskDescription}
            onChange={(e)=>{
              setTaskDescription(e.target.value);
            }} 
            name="" id=""></textarea>
            <button className='BTN'>Create Task</button>
            </div>
        </form>
      </div>
  )
}

export default CreateTask

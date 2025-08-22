import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function ToDoApp() {
    const [task, setTask] = useState('');
    const [todos,setTodos] =useState([]);
    const [error,setError]=useState('')
   //we can handle input field here
    const handleChange=(e)=>{
        setTask(e.target.value); 
        setError('');
    }
    
    const handleSubmit=(e)=>{
    e.preventDefault();
  if (!task.trim()) {
  setError('Please enter a task!!');
  return;
  }
  setTodos([...todos,task]);
  setError('');
  setTask('');
};

    const handleDelete=(index)=>{
        const updatedTodos=todos.filter((_,i)=>i!==index)
        setTodos(updatedTodos);
    }

    return (
        <div>
          <h2 style={{textAlign:'center'}}>TO-DO-LIST</h2>
          <form onSubmit={handleSubmit} style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
          <TextField type="text" label='Enter your task' onChange={handleChange} variant="outlined" value={task}/> 
          <Button sx={{width:'7%',marginLeft:'20px'}}variant="contained" type='submit'>Add</Button>
          </form>
          <p style={{color:'red',marginRight:'150px',fontFamily:'sans-serif'}}>{error}</p>
          <ul style={{ display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column'}}>
            {todos.map((todo, index) => (
          <li key={index} >
            {todo}
            <button style={{border:'none',backgroundColor:'beige',cursor:'pointer'}}onClick={()=>handleDelete(index)}>✖</button>
          </li>
          
        ))}
          </ul>
        </div>
    );
}

export default ToDoApp;
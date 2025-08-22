import '../App.css';
import TextField from '@mui/material/TextField';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Button from '../components/button';


function SignIn() {
  const navigate = useNavigate();
 const [form, setForm] = useState({ username: '', password: '' });
 const[errors,setErrors] = useState({
 usernameError:'',passwordError:''
    });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if(errors.usernameError || e.target.name==='username'){
      setErrors({...errors,usernameError:''});
    }else{
      setErrors({...errors,passwordError:''});
    }
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
       let error='please enter the fields!!!'
      setErrors({...errors,usernameError:error,passwordError:error});
      return;  
  }
    console.log(form, 'Form Data');
    const authUser = JSON.parse(localStorage.getItem('users'));
     const isActive=authUser.find((item)=>item.username.toLowerCase()===form.username.toLowerCase()&&item.password===form.password)
    console.log(isActive,'User Data');
    console.log(authUser,'authUser')
   if(isActive) {
      alert('Login Successful');
      navigate('/todo');
    }
  }

  return (
    <div className="App">
      <div className="App-header">
        <form onSubmit={handleSubmit} className="App-header form" style={{border:'none'}}>
        <h2>Sign In</h2>
        <TextField
          type="text"
          autoComplete="off"
          sx={{ width: '70%', backgroundColor: 'white', color: 'white' }}
          id="outlined-basic1"
          label="Username"
          variant="outlined" name='username' value={form.username} onChange={handleChange}
        />
        <p style={{color:'red',marginRight:'350px'}}>{errors.usernameError}</p>
        <TextField
          type="password"
          autoComplete="new-password"
          sx={{ width: '70%', backgroundColor: 'white', color: 'white' }}
          id="outlined-basic"
          label="Password"
          variant="outlined" name='password' value={form.password} onChange={handleChange}
        />
        <p style={{color:'red',marginRight:'350px'}}>{errors.passwordError}</p>
        {/* <Button variant="contained" type='submit'>Sign In</Button> */}
        <Button type='submit' text='Sign In'/>
        <p>Don't Have An Account? <Link to="/">Sign Up</Link></p>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
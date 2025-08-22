
import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import '../App.css';
import Button from '../components/button';
import { useState } from 'react';
import Input from '../components/InputField';
function SignUp() 
{
   const [form, setForm] = useState({ username: '', email: '' , password: '' });
   const[errors,setErrors] = useState({
usernameError:'',emailError:'',passwordError:''
   });
const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
  if(errors.usernameError ||e.target.name==='username' ){
    setErrors({...errors,usernameError:''});
}else if(errors.emailError || e.target.name==='email'){
  setErrors({...errors,emailError:''});
}else {
  setErrors({...errors,passwordError:''});
}
};



const handleSubmit = (e) => { 
  e.preventDefault();
  let error='please enter the fields!!!'
  if (!form.username || !form.email || !form.password) {
      setErrors({...errors,usernameError:error,emailError:error,passwordError:error})
      return;  
  }
  console.log(form,'Form Data');
  let listOfUsers=JSON.parse(localStorage.getItem('users')) || [];
  listOfUsers.push(form)
  console.log(listOfUsers,'listOfUsers')
    localStorage.setItem('users', JSON.stringify(listOfUsers));
  alert('User Registered Successfully');
  setForm({ username: '', email: '', password: '' });
};
  return (
   <div className="App">
    <div className="App-header">
    <h2>SignUp</h2>
    <form onSubmit={handleSubmit} className="App-header form" style={{border:'none'}}>
     <Input type="text"
          autoComplete="off" inputStylesSx={{width:'70%',backgroundColor:'white',color:'white'}} id="outlined-basic1" label="Username" variant="outlined" value={form.name} onChange={handleChange} name='username'/>
          <p style={{color:'red',marginRight:'350px'}}>{errors.usernameError}</p>
     <Input type="email" autoComplete="off" inputStylesSx={{width:'70%',backgroundColor:'white',color:'white'}} id="outlined-basic2" label="MailId" variant="outlined" value={form.email} onChange={handleChange} name='email'/>
     <p style={{color:'red',marginRight:'350px'}}>{errors.emailError}</p>
     <Input type="password" autoComplete="new-password" inputStylesSx={{width:'70%',backgroundColor:'white',color:'white'}} id="outlined-basic" label="Password" variant="outlined" value={form.password} onChange={handleChange} name='password'/>
     <p style={{color:'red',marginRight:'350px'}}>{errors.passwordError}</p>
     {/* <Button variant="contained" type='submit'> SignUp</Button> */}
      <Button type='submit' text='SignUp'/>
    <p>Already Have An Account? <Link to="/login">Sign In</Link></p>
    </form>
     </div>


   </div>
  
  );

}

export default SignUp
